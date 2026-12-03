import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const cartGiftcardAddJsonHandler = new Hono().post(
  '/cart.giftcard.add.json',
  describeRoute({
    description: 'Create new gift card',
    operationId: 'CartGiftcardAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  result: v.partial(v.object({ code: v.string(), id: v.string() })),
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
  validator(
    'query',
    v.object({
      amount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      code: v.optional(v.string()),
      owner_email: v.optional(v.string()),
      recipient_email: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
