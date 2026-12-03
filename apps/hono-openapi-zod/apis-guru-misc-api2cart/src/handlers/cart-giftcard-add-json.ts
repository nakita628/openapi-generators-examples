import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                result: z
                  .object({ code: z.string().exactOptional(), id: z.string().exactOptional() })
                  .exactOptional(),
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
  validator(
    'query',
    z.object({
      amount: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      code: z.string().exactOptional(),
      owner_email: z.string().exactOptional(),
      recipient_email: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
