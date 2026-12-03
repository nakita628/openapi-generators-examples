import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const promotionsHandler = new Hono().get(
  '/promotions/priceoffers/flights/ond/:origin/:destination',
  describeRoute({
    description: 'Retrieve a best price offer given an origin and destination.',
    operationId: 'Price Offers',
    responses: {
      '200': { content: { 'application/json': { schema: resolver(z.string()) } }, description: '' },
    },
    security: [{ auth: [] }],
    summary: 'Price Offers',
    tags: ['Promotions'],
  }),
  validator('param', z.object({ origin: z.string(), destination: z.string() })),
  validator(
    'query',
    z.object({
      departureDate: z.string(),
      returnDate: z.string(),
      service: z.string().default('amadeusBestPrice').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
