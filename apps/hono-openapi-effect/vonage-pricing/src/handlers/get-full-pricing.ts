import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PricingCountriesResponseSchema)),
          },
        },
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
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String, api_secret: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
