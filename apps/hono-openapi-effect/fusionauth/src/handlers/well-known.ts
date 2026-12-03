import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { JWKSResponseSchema, OpenIdConfigurationSchema } from '../components'

export const wellKnownHandler = new Hono()
  .get(
    '/.well-known/jwks.json',
    describeRoute({
      description:
        'Returns public keys used by FusionAuth to cryptographically verify JWTs using the JSON Web Key format.',
      operationId: 'retrieveJsonWebKeySetWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JWKSResponseSchema)) },
          },
        },
        default: { description: 'Error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/.well-known/openid-configuration',
    describeRoute({
      description: 'Returns the well known OpenID Configuration JSON document',
      operationId: 'retrieveOpenIdConfigurationWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OpenIdConfigurationSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
