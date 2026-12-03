import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ApiKeyResponseSchema } from '../components'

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

export const devFetchApiKeyHandler = new Hono().post(
  '/dev_fetch_api_key',
  describeRoute({
    operationId: 'dev-fetch-api-key',
    summary: 'Fetch an API key (development only)',
    tags: ['authentication'],
    description:
      'For easy testing of mobile apps and other clients and against Zulip\ndevelopment servers, we support fetching a Zulip API key for any user\non the development server without authentication (so that they can\nimplement analogues of the one-click login process available for Zulip\ndevelopment servers on the web).\n\n!!! warn ""\n\n    **Note:** This endpoint is only available on Zulip development\n    servers; for obvious security reasons it will always return an error\n    in a Zulip production server.\n',
    security: [],
    responses: {
      '200': {
        description: 'Success.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ApiKeyResponseSchema)) },
        },
      },
    },
  }),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        username: Type.String({
          description: 'The email address for the user that owns the API key.\n',
          examples: ['iago@zulip.com'],
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
