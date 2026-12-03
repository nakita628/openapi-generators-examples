import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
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
      page_cursor: v.optional(v.string()),
      customer_id: v.string(),
      store_id: v.optional(v.string()),
      lang_id: v.optional(v.string()),
      params: v.optional(v.string(), 'force_all'),
      exclude: v.optional(v.string()),
      response_fields: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
