import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetCrossListings200ResponseSchema,
} from '../components'

export const crossListingsHandler = new Hono().get(
  '/cross_listings',
  describeRoute({
    description:
      'The cross_listings endpoint provides a daily updated list of cross-listed symbols for a specified financial instrument. Cross-listed symbols represent the same security available on multiple exchanges. This endpoint is useful for identifying all the exchanges where a particular security is traded, allowing users to access comprehensive trading information across different markets.',
    operationId: 'GetCrossListings',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetCrossListings200ResponseSchema)),
          },
        },
        description: '',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApiBadRequestErrorResponseBodySchema)),
          },
        },
        description: '',
      },
      '401': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApiUnauthorizedErrorResponseBodySchema)),
          },
        },
        description: '',
      },
      '403': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApiForbiddenErrorResponseBodySchema)),
          },
        },
        description: '',
      },
      '404': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApiNotFoundErrorResponseBodySchema)),
          },
        },
        description: '',
      },
      '414': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApiParameterTooLongErrorResponseBodySchema)),
          },
        },
        description: '',
      },
      '429': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApiTooManyRequestsErrorResponseBodySchema)),
          },
        },
        description: '',
      },
      '500': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApiInternalServerErrorResponseBodySchema)),
          },
        },
        description: '',
      },
    },
    summary: 'Cross listings',
    tags: ['reference_data'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        symbol: Schema.String,
        exchange: Schema.optionalKey(Schema.String),
        mic_code: Schema.optionalKey(Schema.String),
        country: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
