import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ModelResponseCustomerListSchema } from '../components'

export const customerListJsonHandler = new Hono().get(
  '/customer.list.json',
  describeRoute({
    description: 'Get list of customers from store.',
    operationId: 'CustomerList',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ModelResponseCustomerListSchema) } },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['customer'],
  }),
  validator(
    'query',
    z.object({
      page_cursor: z.string().exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      created_from: z.string().exactOptional(),
      created_to: z.string().exactOptional(),
      modified_from: z.string().exactOptional(),
      modified_to: z.string().exactOptional(),
      params: z.string().default('id,email,first_name,last_name').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
      group_id: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
      customer_list_id: z.string().exactOptional(),
      avail: z.stringbool().default(true).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
