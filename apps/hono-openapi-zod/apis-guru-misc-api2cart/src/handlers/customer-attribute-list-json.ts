import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ModelResponseCustomerAttributeListSchema } from '../components'

export const customerAttributeListJsonHandler = new Hono().get(
  '/customer.attribute.list.json',
  describeRoute({
    description: 'Get attributes for specific customer',
    operationId: 'CustomerAttributeList',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(ModelResponseCustomerAttributeListSchema) },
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
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      page_cursor: z.string().exactOptional(),
      customer_id: z.string(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
      params: z.string().default('force_all').exactOptional(),
      exclude: z.string().exactOptional(),
      response_fields: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
