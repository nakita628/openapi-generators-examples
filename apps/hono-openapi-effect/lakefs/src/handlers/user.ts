import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { CurrentUserSchema } from '../components'

export const userHandler = new Hono().get(
  '/user',
  describeRoute({
    tags: ['auth'],
    operationId: 'getCurrentUser',
    summary: 'get current user',
    responses: {
      '200': {
        description: 'user',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(CurrentUserSchema)) },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
