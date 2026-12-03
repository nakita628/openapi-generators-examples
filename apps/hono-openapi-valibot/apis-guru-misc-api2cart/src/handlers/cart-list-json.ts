import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const cartListJsonHandler = new Hono().get(
  '/cart.list.json',
  describeRoute({
    deprecated: true,
    description: 'Get list of supported carts',
    operationId: 'CartList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  result: v.partial(
                    v.object({
                      supported_carts: v.array(
                        v.partial(
                          v.object({
                            cart_id: v.string(),
                            cart_name: v.string(),
                            cart_versions: v.string(),
                            params: v.array(v.string()),
                          }),
                        ),
                      ),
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
    tags: ['cart'],
  }),
  (c) => { throw new Error('Not implemented') },
)
