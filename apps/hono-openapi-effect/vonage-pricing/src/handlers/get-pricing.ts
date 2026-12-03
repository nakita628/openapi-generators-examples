import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PricingCountryResponseSchema)),
          },
        },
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
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ api_key: Schema.String, api_secret: Schema.String, country: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
