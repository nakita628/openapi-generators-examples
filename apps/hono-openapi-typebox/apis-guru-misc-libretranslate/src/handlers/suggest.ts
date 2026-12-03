import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorResponseSchema, SuggestResponseSchema } from '../components'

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

export const suggestHandler = new Hono().post(
  '/suggest',
  describeRoute({
    description: '',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(toStandardSchemaV1(SuggestResponseSchema)) } },
        description: 'Success',
      },
      '403': {
        content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
        description: 'Not authorized',
      },
    },
    summary: 'Submit a suggestion to improve a translation',
    tags: ['feedback'],
  }),
  validator('form', toStandardSchemaV1(Type.String({ examples: ['es'] }))),
  (c) => { throw new Error('Not implemented') },
)
