import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CustomerSchema } from '../components'

export const customerInfoJsonHandler = new Hono().get(
  '/customer.info.json',
  describeRoute({
    description: "Get customers' details from store.",
    operationId: 'CustomerInfo',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  result: CustomerSchema,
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
    tags: ['customer'],
  }),
  validator(
    'query',
    v.object({
      id: v.string(),
      params: v.optional(v.string(), 'id,email,first_name,last_name'),
      response_fields: v.optional(v.string()),
      exclude: v.optional(v.string()),
      store_id: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
