import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      page_cursor: v.optional(v.string()),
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
      store_id: v.optional(v.string()),
      lang_id: v.optional(v.string()),
      group_ids: v.optional(v.string()),
      params: v.optional(v.string(), 'id,name,additional_fields'),
      exclude: v.optional(v.string()),
      response_fields: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
