import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const streamsHandler = new Hono().post(
  '/streams',
  describeRoute({
    description: 'subscribes a client to receive out-of-band data',
    responses: {
      '201': {
        description: 'subscription successfully created',
        content: {
          'application/json': {
            schema: resolver(
              type({
                subscriptionId: type('string').describe(
                  'this unique identifier allows management of the subscription',
                ),
              }).describe('subscription information'),
            ),
          },
        },
      },
    },
  }),
  validator('query', type({ callbackUrl: 'string.url' })),
  (c) => { throw new Error('Not implemented') },
)
