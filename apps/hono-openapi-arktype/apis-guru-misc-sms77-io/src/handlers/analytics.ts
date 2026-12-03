import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const analyticsHandler = new Hono().get(
  '/analytics',
  describeRoute({
    operationId: 'Analytics',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'date?': 'string',
                'direct?': 'number.integer',
                'economy?': 'number.integer',
                'hlr?': 'number.integer',
                'inbound?': 'number.integer',
                'mnp?': 'number.integer',
                'usage_eur?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'voice?': 'number.integer',
              }),
            ),
          },
        },
        description: 'OK',
      },
    },
    tags: ['analytics'],
  }),
  validator(
    'query',
    type({
      'start?': 'string',
      'end?': 'string',
      'label?': 'string',
      'subaccounts?': 'string',
      'group_by?': "'date' | 'label' | 'subaccount' | 'country'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
