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

export const getPrefixPricingHandler = new Hono().get(
  '/get-prefix-pricing/outbound/:type',
  describeRoute({
    description: 'Retrieves the pricing information based on the dialing prefix.\n',
    operationId: 'retrievePrefixPricing',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PricingCountriesResponseSchema)),
          },
        },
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
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ api_key: Schema.String, api_secret: Schema.String, prefix: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
