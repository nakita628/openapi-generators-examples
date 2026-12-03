import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                result: z.object({}).exactOptional(),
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
      name: z.string(),
      store_id: z.string().exactOptional(),
      stores_ids: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
