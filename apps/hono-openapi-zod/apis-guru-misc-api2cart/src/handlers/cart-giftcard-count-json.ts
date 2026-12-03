import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const cartGiftcardCountJsonHandler = new Hono().get(
  '/cart.giftcard.count.json',
  describeRoute({
    description: 'Get gift cards count.',
    operationId: 'CartGiftcardCount',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z.object({ gift_cards_count: z.string().exactOptional() }).exactOptional(),
                return_code: z.int().exactOptional(),
                return_message: z.string().exactOptional(),
              }),
            ),
          },
        },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['cart'],
  }),
  validator('query', z.object({ store_id: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
