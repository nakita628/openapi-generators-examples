import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { RecordsResponseSchema } from '../components'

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

export const recordsHandler = new Hono().get(
  '/records/:field',
  describeRoute({
    operationId: 'get_records_by_field',
    summary: 'GET /records/{field}',
    description: 'Get top performances in a stat',
    tags: ['records'],
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json; charset=utf-8': {
            schema: resolver(toStandardSchemaV1(Type.Array(RecordsResponseSchema))),
          },
        },
      },
    },
  }),
  validator('param', toStandardSchemaV1(Type.Object({ field: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
