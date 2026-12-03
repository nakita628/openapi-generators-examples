import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const statusHandler = new Hono().get(
  '/status',
  describeRoute({
    operationId: 'Status',
    responses: {
      '200': {
        content: {
          'text/plain': {
            schema: resolver(
              z.string().meta({ examples: ['DELIVERED\n2020-01-09 15:41:30.656\n'] }),
            ),
          },
        },
        description: 'OK',
      },
    },
    tags: ['status'],
  }),
  validator('query', z.object({ msg_id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
