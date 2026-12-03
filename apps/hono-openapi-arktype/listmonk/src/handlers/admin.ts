import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const adminHandler = new Hono().post(
  '/admin/reload',
  describeRoute({
    tags: ['Admin'],
    description: 'restarts the app',
    operationId: 'reloadApp',
    responses: {
      '200': {
        description: 'OK',
        content: { 'application/json': { schema: resolver(type({ 'data?': 'boolean' })) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
