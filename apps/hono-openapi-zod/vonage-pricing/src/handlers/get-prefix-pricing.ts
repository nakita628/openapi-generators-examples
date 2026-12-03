import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PricingCountriesResponseSchema,
  BadRequestErrorResponse,
  NotFoundErrorResponse,
  TooManyRequestsErrorResponse,
  UnauthorizedErrorResponse,
} from '../components'

export const getPrefixPricingHandler = new Hono().get(
  '/get-prefix-pricing/outbound/:type',
  describeRoute({
    description: 'Retrieves the pricing information based on the dialing prefix.\n',
    operationId: 'retrievePrefixPricing',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(PricingCountriesResponseSchema) } },
        description: 'Pricing countries response',
      },
      '400': BadRequestErrorResponse,
      '401': UnauthorizedErrorResponse,
      '404': NotFoundErrorResponse,
      '429': TooManyRequestsErrorResponse,
    },
    summary: 'Retrieve outbound pricing for a specific dialing prefix.',
    tags: ['Pricing'],
  }),
  validator('param', z.object({ type: z.string() })),
  validator('query', z.object({ api_key: z.string(), api_secret: z.string(), prefix: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
