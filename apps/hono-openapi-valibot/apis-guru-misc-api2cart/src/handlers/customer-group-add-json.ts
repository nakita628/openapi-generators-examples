import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const customerGroupAddJsonHandler = new Hono().post(
  '/customer.group.add.json',
  describeRoute({
    description: 'Create customer group.',
    operationId: 'CustomerGroupAdd',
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
    tags: ['customer'],
  }),
  validator(
    'query',
    v.object({
      name: v.string(),
      store_id: v.optional(v.string()),
      stores_ids: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
