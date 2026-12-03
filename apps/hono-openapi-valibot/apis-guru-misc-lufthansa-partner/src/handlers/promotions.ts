import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const promotionsHandler = new Hono().get(
  '/promotions/priceoffers/flights/ond/:origin/:destination',
  describeRoute({
    description: 'Retrieve a best price offer given an origin and destination.',
    operationId: 'Price Offers',
    responses: {
      '200': { content: { 'application/json': { schema: resolver(v.string()) } }, description: '' },
    },
    security: [{ auth: [] }],
    summary: 'Price Offers',
    tags: ['Promotions'],
  }),
  validator('param', v.object({ origin: v.string(), destination: v.string() })),
  validator(
    'query',
    v.object({
      departureDate: v.string(),
      returnDate: v.string(),
      service: v.optional(v.string(), 'amadeusBestPrice'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
