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

export const getFullPricingHandler = new Hono().get(
  '/get-full-pricing/outbound/:type',
  describeRoute({
    description: 'Retrieves the pricing information for all countries.\n',
    operationId: 'retrievePricingAllCountries',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(PricingCountriesResponseSchema) } },
        description: 'Pricing response',
      },
      '400': BadRequestErrorResponse,
      '401': UnauthorizedErrorResponse,
      '404': NotFoundErrorResponse,
      '429': TooManyRequestsErrorResponse,
    },
    summary: 'Retrieve outbound pricing for all countries.',
    tags: ['Pricing'],
  }),
  validator('param', z.object({ type: z.string() })),
  validator('query', z.object({ api_key: z.string(), api_secret: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
