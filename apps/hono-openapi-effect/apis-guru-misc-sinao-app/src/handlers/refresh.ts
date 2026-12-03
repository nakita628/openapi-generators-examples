import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { JsonWebTokenSchema } from '../components'

export const refreshHandler = new Hono().get(
  '/refresh',
  describeRoute({
    description: 'Refresh token without relogin',
    operationId: 'auth.refresh',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(JsonWebTokenSchema)) },
        },
        description: 'Success',
      },
    },
    security: [{}],
    summary: 'Refresh a token',
    tags: ['Authentication'],
  }),
  (c) => { throw new Error('Not implemented') },
)
