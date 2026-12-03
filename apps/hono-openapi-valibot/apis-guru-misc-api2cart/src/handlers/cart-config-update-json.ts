import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CartConfigUpdateSchema } from '../components'

export const cartConfigUpdateJsonHandler = new Hono().put(
  '/cart.config.update.json',
  describeRoute({
    deprecated: true,
    description: 'Use this API method to update custom data in client database.',
    operationId: 'CartConfigUpdate',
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
    tags: ['cart'],
  }),
  validator('json', CartConfigUpdateSchema),
  (c) => { throw new Error('Not implemented') },
)
