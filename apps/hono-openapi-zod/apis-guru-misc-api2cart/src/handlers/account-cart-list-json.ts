import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                result: z
                  .object({
                    carts: z
                      .array(
                        z.object({
                          cart_id: z.string().exactOptional(),
                          id: z.string().exactOptional(),
                          store_key: z.string().exactOptional(),
                          total_calls: z.string().exactOptional(),
                          url: z.string().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                    carts_count: z.int().exactOptional(),
                  })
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
    security: [{ api_key: [] }],
    tags: ['account'],
  }),
  validator(
    'query',
    z.object({
      params: z.string().default('force_all').exactOptional(),
      exclude: z.string().exactOptional(),
      request_from_date: z.string().exactOptional(),
      request_to_date: z.string().exactOptional(),
      store_url: z.string().exactOptional(),
      store_key: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
