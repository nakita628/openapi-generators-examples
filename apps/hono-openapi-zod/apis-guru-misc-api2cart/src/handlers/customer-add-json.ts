import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CustomerAddSchema } from '../components'

export const customerAddJsonHandler = new Hono().post(
  '/customer.add.json',
  describeRoute({
    description: 'Add customer into store.',
    operationId: 'CustomerAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z.object({ customer_id: z.string().exactOptional() }).exactOptional(),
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
  validator('json', CustomerAddSchema),
  (c) => { throw new Error('Not implemented') },
)
