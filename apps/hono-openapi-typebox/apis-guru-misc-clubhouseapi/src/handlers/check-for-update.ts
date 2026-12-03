import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const checkForUpdateHandler = new Hono().get(
  '/check_for_update',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              hasUpdate: {
                value: {
                  app_build: 262,
                  app_url: 'https://apps.apple.com/us/app/id1503133294',
                  app_version: '0.1.24',
                  has_update: true,
                  is_mandatory: true,
                  success: true,
                },
              },
              noUpdate: { value: { has_update: false, success: true } },
            },
          },
        },
        description: 'successful response',
      },
    },
    summary:
      'Clubhouse uses this to check for updates when app is not installed from App Store (eg TestFlight)',
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        is_testflight: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
