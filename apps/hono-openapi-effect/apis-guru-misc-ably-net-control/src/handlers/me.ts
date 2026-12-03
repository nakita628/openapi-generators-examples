import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, MeSchema } from '../components'

export const meHandler = new Hono().get(
  '/me',
  describeRoute({
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(MeSchema)) } },
        description: 'Token details',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'Authentication failed',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'Internal server error',
      },
    },
    security: [{ bearer_auth: [] }],
    summary: 'Get token details',
    tags: ['tokens'],
  }),
  (c) => { throw new Error('Not implemented') },
)
