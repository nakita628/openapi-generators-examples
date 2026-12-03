import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const adminHandler = new Hono().post(
  '/admin/reload',
  describeRoute({
    tags: ['Admin'],
    description: 'restarts the app',
    operationId: 'reloadApp',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': { schema: resolver(v.partial(v.object({ data: v.boolean() }))) },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
