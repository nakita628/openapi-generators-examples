import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { UserSchema, ErrorResponse } from '../components'

export const userHandler = new Hono().get(
  '/user',
  describeRoute({
    operationId: 'getCurrentUser',
    summary: 'Get the current user',
    tags: ['user'],
    responses: {
      '200': {
        description: 'OK',
        content: { 'application/json': { schema: resolver(UserSchema) } },
      },
      default: ErrorResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
