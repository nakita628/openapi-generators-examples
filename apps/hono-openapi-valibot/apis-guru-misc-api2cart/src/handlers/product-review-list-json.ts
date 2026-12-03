import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ProductReviewSchema } from '../components'

export const productReviewListJsonHandler = new Hono().get(
  '/product.review.list.json',
  describeRoute({
    description: 'Get reviews of a specific product.',
    operationId: 'ProductReviewList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  result: v.partial(
                    v.object({
                      reviews: v.array(ProductReviewSchema),
                      total_count: v.pipe(v.number(), v.integer()),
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
    security: [{ api_key: [], store_key: [] }],
    tags: ['product'],
  }),
  validator(
    'query',
    v.object({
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
      page_cursor: v.optional(v.string()),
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
      product_id: v.string(),
      ids: v.optional(v.string()),
      store_id: v.optional(v.string()),
      status: v.optional(v.string()),
      params: v.optional(
        v.string(),
        'id,customer_id,email,message,status,product_id,nick_name,summary,rating,ratings,status,created_time',
      ),
      exclude: v.optional(v.string()),
      response_fields: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
