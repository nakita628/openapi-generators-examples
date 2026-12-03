import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { JwksResponseSchema } from '../components'

export const wellKnownHandler = new Hono().get(
  '/.well-known/jwks.json',
  describeRoute({
    summary: 'get JWKS for Vault JWT authentication',
    operationId: 'getJwks',
    tags: ['setting'],
    responses: {
      '200': {
        description: 'JSON Web Key Set',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(JwksResponseSchema)) },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
