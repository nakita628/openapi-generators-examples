import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorOAuth2Schema, OidcUserInfoSchema } from '../components'

export const userinfoHandler = new Hono().get(
  '/userinfo',
  describeRoute({
    description:
      "This endpoint returns the payload of the ID Token, including `session.id_token` values, of\nthe provided OAuth 2.0 Access Token's consent request.\n\nIn the case of authentication error, a WWW-Authenticate header might be set in the response\nwith more information about the error. See [the spec](https://datatracker.ietf.org/doc/html/rfc6750#section-3)\nfor more details about header format.",
    operationId: 'getOidcUserInfo',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(OidcUserInfoSchema)) },
        },
        description: 'oidcUserInfo',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorOAuth2Schema)) },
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
