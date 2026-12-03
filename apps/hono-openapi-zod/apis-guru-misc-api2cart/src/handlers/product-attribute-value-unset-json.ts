import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const productAttributeValueUnsetJsonHandler = new Hono().post(
  '/product.attribute.value.unset.json',
  describeRoute({
    description: 'Removes attribute value for a product.',
    operationId: 'ProductAttributeValueUnset',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z.object({ success: z.string().exactOptional() }).exactOptional(),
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
    tags: ['product'],
  }),
  validator(
    'query',
    z.object({
      product_id: z.string(),
      attribute_id: z.string(),
      store_id: z.string().exactOptional(),
      include_default: z.stringbool().default(false).exactOptional(),
      reindex: z.stringbool().default(true).exactOptional(),
      clear_cache: z.stringbool().default(true).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
