import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CartShippingZoneSchema } from '../components'

export const cartShippingZonesListJsonHandler = new Hono().get(
  '/cart.shipping_zones.list.json',
  describeRoute({
    description: 'Get list of shipping zones',
    operationId: 'CartShippingZonesList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  result: CartShippingZoneSchema,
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
      store_id: v.optional(v.string()),
      start: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
      count: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '10',
        ),
        v.metadata({ default: 10 }),
      ),
      params: v.optional(v.string(), 'id,name,enabled'),
      response_fields: v.optional(v.string()),
      exclude: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
