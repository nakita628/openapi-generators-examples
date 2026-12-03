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
  SplitsCalendarResponseItemSchema,
} from '../components'

export const splitsCalendarHandler = new Hono().get(
  '/splits_calendar',
  describeRoute({
    description:
      'The splits calendar endpoint provides a detailed calendar of past stock split events within a specified date range. By setting the `start_date` and `end_date` parameters, users can retrieve a list of stock splits, including the company name, split ratio, and effective date. This endpoint is useful for tracking changes in stock structure and analyzing how past splits affected stock prices.',
    operationId: 'GetSplitsCalendar',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(type(SplitsCalendarResponseItemSchema).array()) },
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
    summary: 'Splits calendar',
    tags: ['fundamentals'],
  }),
  validator(
    'query',
    type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'page?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
