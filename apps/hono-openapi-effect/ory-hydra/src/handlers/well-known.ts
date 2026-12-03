import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorOAuth2Schema, JsonWebKeySetSchema, OidcConfigurationSchema } from '../components'

export const wellKnownHandler = new Hono()
  .get(
    '/.well-known/jwks.json',
    describeRoute({
      description:
        'This endpoint returns JSON Web Keys required to verifying OpenID Connect ID Tokens and,\nif enabled, OAuth 2.0 JWT Access Tokens. This endpoint can be used with client libraries like\n[node-jwks-rsa](https://github.com/auth0/node-jwks-rsa) among others.\n\nAdding custom keys requires first creating a keyset via the createJsonWebKeySet operation,\nand then configuring the webfinger.jwks.broadcast_keys configuration value to include the keyset name.',
      operationId: 'discoverJsonWebKeys',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(JsonWebKeySetSchema)),
            },
          },
          description: 'jsonWebKeySet',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorOAuth2Schema)) },
          },
          description: 'errorOAuth2',
        },
      },
      summary: 'Discover Well-Known JSON Web Keys',
      tags: ['wellknown'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/.well-known/openid-configuration',
    describeRoute({
      description:
        "A mechanism for an OpenID Connect Relying Party to discover the End-User's OpenID Provider and obtain information needed to interact with it, including its OAuth 2.0 endpoint locations.\n\nPopular libraries for OpenID Connect clients include oidc-client-js (JavaScript), go-oidc (Golang), and others.\nFor a full list of clients go here: https://openid.net/developers/certified/",
      operationId: 'discoverOidcConfiguration',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OidcConfigurationSchema)),
            },
          },
          description: 'oidcConfiguration',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorOAuth2Schema)) },
          },
          description: 'errorOAuth2',
        },
      },
      summary: 'OpenID Connect Discovery',
      tags: ['oidc'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
