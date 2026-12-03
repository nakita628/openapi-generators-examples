import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetCurrencyConversion200ResponseSchema,
  FormatEnumSchema,
} from '../components'

export const currencyConversionHandler = new Hono().get(
  '/currency_conversion',
  describeRoute({
    description:
      'The currency conversion endpoint provides real-time exchange rates and calculates the converted amount for specified currency pairs, including both forex and cryptocurrencies. This endpoint is useful for obtaining up-to-date conversion values between two currencies, facilitating tasks such as financial reporting, e-commerce transactions, and travel budgeting.',
    operationId: 'GetCurrencyConversion',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(GetCurrencyConversion200ResponseSchema) },
        },
        description: '',
      },
      '400': {
        content: { 'application/json': { schema: resolver(ApiBadRequestErrorResponseBodySchema) } },
        description: '',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(ApiUnauthorizedErrorResponseBodySchema) },
        },
        description: '',
      },
      '403': {
        content: { 'application/json': { schema: resolver(ApiForbiddenErrorResponseBodySchema) } },
        description: '',
      },
      '404': {
        content: { 'application/json': { schema: resolver(ApiNotFoundErrorResponseBodySchema) } },
        description: '',
      },
      '414': {
        content: {
          'application/json': { schema: resolver(ApiParameterTooLongErrorResponseBodySchema) },
        },
        description: '',
      },
      '429': {
        content: {
          'application/json': { schema: resolver(ApiTooManyRequestsErrorResponseBodySchema) },
        },
        description: '',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(ApiInternalServerErrorResponseBodySchema) },
        },
        description: '',
      },
    },
    summary: 'Currency conversion',
    tags: ['currencies'],
  }),
  validator(
    'query',
    type({
      symbol: 'string',
      amount: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'date?': 'string',
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'timezone?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
