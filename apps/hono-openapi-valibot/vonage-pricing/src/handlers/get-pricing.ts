import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  PricingCountryResponseSchema,
  BadRequestErrorResponse,
  NotFoundErrorResponse,
  TooManyRequestsErrorResponse,
  UnauthorizedErrorResponse,
} from '../components'

export const getPricingHandler = new Hono().get(
  '/get-pricing/outbound/:type',
  describeRoute({
    description: 'Retrieves the pricing information based on the specified country.\n',
    operationId: 'retrievePricingCountry',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(PricingCountryResponseSchema) } },
        description: 'Pricing information for a specific country.',
      },
      '400': BadRequestErrorResponse,
      '401': UnauthorizedErrorResponse,
      '404': NotFoundErrorResponse,
      '429': TooManyRequestsErrorResponse,
    },
    summary: 'Retrieve outbound pricing for a specific country.',
    tags: ['Pricing'],
  }),
  validator('param', v.object({ type: v.string() })),
  validator(
    'query',
    v.object({ api_key: v.string(), api_secret: v.string(), country: v.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
