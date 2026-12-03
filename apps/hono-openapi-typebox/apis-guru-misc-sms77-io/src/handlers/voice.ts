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

export const voiceHandler = new Hono().post(
  '/voice',
  describeRoute({
    operationId: 'Voice',
    responses: {
      '200': {
        content: {
          'text/plain': {
            schema: resolver(
              toStandardSchemaV1(Type.String({ examples: ['100\n123456789\n0\n'] })),
            ),
          },
        },
        description: 'OK',
      },
    },
    tags: ['voice'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        to: Type.String(),
        text: Type.String({ maxLength: 10000 }),
        xml: Type.Optional(Type.Union([Type.Literal(1), Type.Literal(0)])),
        from: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
