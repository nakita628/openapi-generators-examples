import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  result: v.partial(v.object({ store_key: v.string() })),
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
    security: [{ api_key: [] }],
    tags: ['account'],
  }),
  validator('json', AccountCartAddSchema),
  (c) => { throw new Error('Not implemented') },
)
