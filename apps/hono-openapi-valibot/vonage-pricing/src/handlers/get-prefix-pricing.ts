import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('param', v.object({ type: v.string() })),
  validator('query', v.object({ api_key: v.string(), api_secret: v.string(), prefix: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
