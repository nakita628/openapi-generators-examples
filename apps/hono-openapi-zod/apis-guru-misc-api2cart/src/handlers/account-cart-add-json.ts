import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AccountCartAddSchema } from '../components'

export const accountCartAddJsonHandler = new Hono().post(
  '/account.cart.add.json',
  describeRoute({
    description: 'Add store to the account',
    operationId: 'AccountCartAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z.object({ store_key: z.string().exactOptional() }).exactOptional(),
                return_code: z.int().exactOptional(),
                return_message: z.string().exactOptional(),
              }),
            ),
          },
        },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [] }],
    tags: ['account'],
  }),
  validator('json', AccountCartAddSchema),
  (c) => { throw new Error('Not implemented') },
)
