import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const balanceHandler = new Hono().get(
  '/balance',
  describeRoute({
    operationId: 'Balance',
    responses: {
      '200': {
        content: {
          'text/plain': {
            schema: resolver(
              v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [12.34] }),
              ),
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
