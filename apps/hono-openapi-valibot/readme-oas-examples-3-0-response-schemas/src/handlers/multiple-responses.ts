import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const multipleResponsesHandler = new Hono().get(
  '/multiple-responses/object',
  describeRoute({
    summary: 'Object',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(v.partial(v.object({ hello: v.string(), there: v.string() }))),
          },
        },
      },
      '400': {
        description: 'A 400 error response',
        content: {
          'application/json': {
            schema: resolver(v.partial(v.object({ obi: v.string(), wan: v.string() }))),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
