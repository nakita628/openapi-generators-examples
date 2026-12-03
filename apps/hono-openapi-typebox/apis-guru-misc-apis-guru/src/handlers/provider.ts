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

export const providerHandler = new Hono().get(
  '/:provider/services.json',
  describeRoute({
    description: 'List all serviceNames in the directory for a particular providerName\n',
    operationId: 'getServices',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  data: Type.Optional(Type.Array(Type.String({ minLength: 0 }), { minItems: 1 })),
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'List all serviceNames for a particular provider',
    tags: ['APIs'],
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({
        provider: Type.String({ minLength: 1, maxLength: 255, examples: ['apis.guru'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
