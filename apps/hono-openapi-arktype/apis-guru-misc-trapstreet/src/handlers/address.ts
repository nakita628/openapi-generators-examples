import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const addressHandler = new Hono().get(
  '/:address',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(type({ 'description?': 'string', 'trap?': 'boolean' })),
          },
        },
        description: 'OK',
      },
    },
  }),
  validator('param', type({ address: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
