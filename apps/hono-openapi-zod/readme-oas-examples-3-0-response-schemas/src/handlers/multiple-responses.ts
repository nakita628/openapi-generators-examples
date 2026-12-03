import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const multipleResponsesHandler = new Hono().get(
  '/multiple-responses/object',
  describeRoute({
    summary: 'Object',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({ hello: z.string().exactOptional(), there: z.string().exactOptional() }),
            ),
          },
        },
      },
      '400': {
        description: 'A 400 error response',
        content: {
          'application/json': {
            schema: resolver(
              z.object({ obi: z.string().exactOptional(), wan: z.string().exactOptional() }),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
