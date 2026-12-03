import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const balanceHandler = new Hono().get(
  '/balance',
  describeRoute({
    operationId: 'Balance',
    responses: {
      '200': {
        content: {
          'text/plain': {
            schema: resolver(
              type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            ),
          },
        },
        description: 'OK',
      },
    },
    tags: ['balance'],
  }),
  (c) => { throw new Error('Not implemented') },
)
