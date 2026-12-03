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

export const validateForVoiceHandler = new Hono().post(
  '/validate_for_voice',
  describeRoute({
    operationId: 'ValidateForVoice',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  code: Type.Optional(Type.String()),
                  error: Type.Optional(Type.String()),
                  success: Type.Optional(Type.Boolean()),
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    tags: ['validate_for_voice'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        number: Type.String(),
        callback: Type.Optional(Type.String({ format: 'uri' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
