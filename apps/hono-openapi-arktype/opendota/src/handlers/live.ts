import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const liveHandler = new Hono().get(
  '/live',
  describeRoute({
    operationId: 'get_live',
    summary: 'GET /live',
    description: 'Get top currently ongoing live games',
    tags: ['live'],
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json; charset=utf-8': { schema: resolver(type(type({})).array()) },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
