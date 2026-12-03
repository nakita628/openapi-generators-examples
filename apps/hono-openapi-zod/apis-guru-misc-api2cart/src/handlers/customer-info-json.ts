import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                result: CustomerSchema.exactOptional(),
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
    tags: ['customer'],
  }),
  validator(
    'query',
    z.object({
      id: z.string(),
      params: z.string().default('id,email,first_name,last_name').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
