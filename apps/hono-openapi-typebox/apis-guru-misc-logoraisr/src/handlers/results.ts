import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ResultResponseSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const resultsHandler = new Hono().get(
  '/results/:result_file_id/',
  describeRoute({
    description: 'This GET-Method returns the URL where the result can downloaded from.',
    operationId: 'results_read',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ResultResponseSchema)) },
        },
        description: '',
      },
      '400': { description: 'BAD REQUEST' },
      '403': { description: 'FORBIDDEN' },
    },
    summary: 'Get the result from image processing',
    tags: ['results'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ result_file_id: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
