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

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    description: 'It "status" == true then API is up, else the API is down',
    operationId: 'Get the status of the API service',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              statusFalse: { value: { status: false } },
              statusTrue: { value: { status: true } },
            },
            schema: resolver(
              toStandardSchemaV1(Type.Object({ status: Type.Optional(Type.Boolean()) })),
            ),
          },
        },
        description: 'Successful Response',
      },
      '404': { description: 'Not Found' },
    },
    summary: 'Status',
  }),
  (c) => { throw new Error('Not implemented') },
)
