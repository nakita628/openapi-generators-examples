import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  result: v.partial(v.object({ customer_id: v.string() })),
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
  validator('json', CustomerAddSchema),
  (c) => { throw new Error('Not implemented') },
)
