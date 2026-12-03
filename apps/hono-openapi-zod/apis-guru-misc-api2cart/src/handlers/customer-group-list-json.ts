import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ModelResponseCustomerGroupListSchema } from '../components'

export const customerGroupListJsonHandler = new Hono().get(
  '/customer.group.list.json',
  describeRoute({
    description: 'Get list of customers groups.',
    operationId: 'CustomerGroupList',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ModelResponseCustomerGroupListSchema) } },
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
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
      group_ids: z.string().exactOptional(),
      params: z.string().default('id,name,additional_fields').exactOptional(),
      exclude: z.string().exactOptional(),
      response_fields: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
