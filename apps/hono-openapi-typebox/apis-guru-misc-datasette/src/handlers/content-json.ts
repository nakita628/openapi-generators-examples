import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const contentJsonHandler = new Hono().get(
  '/content.json',
  describeRoute({
    description: 'Accepts SQLite SQL query, returns JSON. Does not allow PRAGMA statements.',
    operationId: 'query',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.Object({})))) },
        },
        description: 'Successful SQL results',
      },
      '400': { description: 'Bad request' },
      '500': { description: 'Internal server error' },
    },
    summary: 'Execute a SQLite SQL query against the content database',
  }),
  validator(
    'query',
    toStandardSchemaV1(Type.Object({ sql: Type.String(), _shape: Type.Literal('array') })),
  ),
  (c) => { throw new Error('Not implemented') },
)
