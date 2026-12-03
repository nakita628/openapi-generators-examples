import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const customerFindJsonHandler = new Hono().get(
  '/customer.find.json',
  describeRoute({
    description: 'Find customers in store.',
    operationId: 'CustomerFind',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  result: v.partial(
                    v.object({
                      email: v.string(),
                      first_name: v.string(),
                      id: v.string(),
                      last_name: v.string(),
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
    tags: ['customer'],
  }),
  validator(
    'query',
    v.object({
      find_value: v.string(),
      find_where: v.optional(v.string(), 'email'),
      find_params: v.optional(v.string(), 'whole_words'),
      store_id: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
