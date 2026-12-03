import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ModelResponseOrderAbandonedListSchema } from '../components'

export const orderAbandonedListJsonHandler = new Hono().get(
  '/order.abandoned.list.json',
  describeRoute({
    description: 'Get list of orders that were left by customers before completing the order.',
    operationId: 'OrderAbandonedList',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(ModelResponseOrderAbandonedListSchema) },
        },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['order'],
  }),
  validator(
    'query',
    v.object({
      customer_id: v.optional(v.string()),
      customer_email: v.optional(v.string()),
      created_to: v.optional(v.string()),
      created_from: v.optional(v.string()),
      modified_to: v.optional(v.string()),
      modified_from: v.optional(v.string()),
      skip_empty_email: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      store_id: v.optional(v.string()),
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
      params: v.optional(v.string(), 'customer,totals,items'),
      response_fields: v.optional(v.string()),
      exclude: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
