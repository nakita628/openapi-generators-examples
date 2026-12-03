import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { OAuthAuthorizeRedirectResponseResponse } from '../components'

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

export const authorizeHandler = new Hono().get(
  '/authorize',
  describeRoute({
    summary: 'Redirects to an external OAuth provider. Usually for use as clickable links.',
    tags: ['oauth-client'],
    security: [{ APIKeyAuth: [] }],
    responses: { '302': OAuthAuthorizeRedirectResponseResponse },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        provider: Type.String({ pattern: '^[a-zA-Z0-9]+$' }),
        scopes: Type.String({ pattern: '[^ ]+( +[^ ]+)*' }),
        invite_token: Type.Optional(Type.String()),
        redirect_to: Type.Optional(Type.String({ format: 'uri' })),
        code_challenge_method: Type.Optional(
          Type.Union([Type.Literal('plain'), Type.Literal('s256')]),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
