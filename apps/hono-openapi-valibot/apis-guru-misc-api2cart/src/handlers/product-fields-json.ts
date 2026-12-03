import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const productFieldsJsonHandler = new Hono().get(
  '/product.fields.json',
  describeRoute({
    description: 'Retrieve all available fields for product item in store.',
    operationId: 'ProductFields',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  result: v.object({}),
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
    tags: ['product'],
  }),
  (c) => { throw new Error('Not implemented') },
)
