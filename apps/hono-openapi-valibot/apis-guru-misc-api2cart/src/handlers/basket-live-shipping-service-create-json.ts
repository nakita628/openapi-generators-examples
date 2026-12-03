import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const basketLiveShippingServiceCreateJsonHandler = new Hono().post(
  '/basket.live_shipping_service.create.json',
  describeRoute({
    description: 'Create live shipping rate service. (Beta)',
    operationId: 'BasketLiveShippingServiceCreate',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  result: v.partial(v.object({ id: v.pipe(v.number(), v.integer()) })),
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
    tags: ['basket'],
  }),
  validator(
    'query',
    v.object({ store_id: v.optional(v.string()), name: v.string(), callback: v.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
