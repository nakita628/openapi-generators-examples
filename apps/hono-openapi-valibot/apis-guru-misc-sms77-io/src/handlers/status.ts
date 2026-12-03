import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const statusHandler = new Hono().get(
  '/status',
  describeRoute({
    operationId: 'Status',
    responses: {
      '200': {
        content: {
          'text/plain': {
            schema: resolver(
              v.pipe(
                v.string(),
                v.metadata({ examples: ['DELIVERED\n2020-01-09 15:41:30.656\n'] }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    tags: ['status'],
  }),
  validator('query', v.object({ msg_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
