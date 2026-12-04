import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { GenericErrorSchema, JsonWebKeySetSchema } from '../components'

export const wellKnownHandler = new Hono().get(
  '/.well-known/jwks.json',
  describeRoute({
    description:
      'This endpoint returns cryptographic keys that are required to, for example, verify signatures of ID Tokens.',
    operationId: 'getWellKnownJSONWebKeys',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(JsonWebKeySetSchema)) },
        },
        description: 'jsonWebKeySet',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(GenericErrorSchema)) },
        },
        description: 'genericError',
      },
    },
    summary: 'Lists Cryptographic Keys',
    tags: ['api'],
  }),
  (c) => { throw new Error('Not implemented') },
)
