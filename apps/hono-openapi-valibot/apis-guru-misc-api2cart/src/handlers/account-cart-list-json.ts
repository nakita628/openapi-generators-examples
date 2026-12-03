import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const accountCartListJsonHandler = new Hono().get(
  '/account.cart.list.json',
  describeRoute({
    description: 'Get list of carts.',
    operationId: 'AccountCartList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  result: v.partial(
                    v.object({
                      carts: v.array(
                        v.partial(
                          v.object({
                            cart_id: v.string(),
                            id: v.string(),
                            store_key: v.string(),
                            total_calls: v.string(),
                            url: v.string(),
                          }),
                        ),
                      ),
                      carts_count: v.pipe(v.number(), v.integer()),
                    }),
                  ),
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
    security: [{ api_key: [] }],
    tags: ['account'],
  }),
  validator(
    'query',
    v.object({
      params: v.optional(v.string(), 'force_all'),
      exclude: v.optional(v.string()),
      request_from_date: v.optional(v.string()),
      request_to_date: v.optional(v.string()),
      store_url: v.optional(v.string()),
      store_key: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
