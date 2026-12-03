import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  result: v.partial(v.object({ gift_cards_count: v.string() })),
                  return_code: v.pipe(v.number(), v.integer()),
                  return_message: v.string(),
                }),
              ),
            ),
          },
        },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['cart'],
  }),
  validator('query', v.partial(v.object({ store_id: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
