import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const promotionsHandler = new Hono().get(
  '/promotions/priceoffers/flights/ond/:origin/:destination',
  describeRoute({
    description: 'Retrieve a best price offer given an origin and destination.',
    operationId: 'Price Offers',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type('string')) } },
        description: '',
      },
    },
    security: [{ auth: [] }],
    summary: 'Price Offers',
    tags: ['Promotions'],
  }),
  validator('param', type({ origin: 'string', destination: 'string' })),
  validator('query', type({ departureDate: 'string', returnDate: 'string', 'service?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
