import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorOAuth2Schema, OidcUserInfoSchema } from '../components'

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

export const userinfoHandler = new Hono().get(
  '/userinfo',
  describeRoute({
    description:
      "This endpoint returns the payload of the ID Token, including `session.id_token` values, of\nthe provided OAuth 2.0 Access Token's consent request.\n\nIn the case of authentication error, a WWW-Authenticate header might be set in the response\nwith more information about the error. See [the spec](https://datatracker.ietf.org/doc/html/rfc6750#section-3)\nfor more details about header format.",
    operationId: 'getOidcUserInfo',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(OidcUserInfoSchema)) },
        },
        description: 'oidcUserInfo',
      },
      default: {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorOAuth2Schema)) },
        },
        description: 'errorOAuth2',
      },
    },
    security: [{ oauth2: [] }],
    summary: 'OpenID Connect Userinfo',
    tags: ['oidc'],
  }),
  (c) => { throw new Error('Not implemented') },
)
