import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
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
        content: { 'application/json': { schema: resolver(CurrentUserSchema) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
