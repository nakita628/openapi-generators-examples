import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTimeSeries200ResponseSchema,
  GetTimeSeriesCross200ResponseSchema,
  IntervalEnumSchema,
  TypeEnumSchema,
  OrderEnumSchema,
  FormatEnumSchema,
  AdjustEnumSchema,
} from '../components'

export const timeSeriesHandler = new Hono()
  .get(
    '/time_series',
    describeRoute({
      description:
        'The time series endpoint provides detailed historical data for a specified financial instrument. It returns two main components: metadata, which includes essential information about the instrument, and a time series dataset. The time series consists of chronological entries with Open, High, Low, and Close prices, and for applicable instruments, it also includes trading volume. This endpoint is ideal for retrieving comprehensive historical price data for analysis or visualization purposes.',
      operationId: 'GetTimeSeries',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetTimeSeries200ResponseSchema) } },
          description: '',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiBadRequestErrorResponseBodySchema) },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiUnauthorizedErrorResponseBodySchema) },
          },
          description: '',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiForbiddenErrorResponseBodySchema) },
          },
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
      summary: 'Time series',
      tags: ['market_data'],
    }),
    validator(
      'query',
      v.object({
        symbol: v.optional(v.string()),
        isin: v.optional(v.string()),
        figi: v.optional(v.string()),
        cusip: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '30',
        ),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        type: v.optional(TypeEnumSchema),
        timezone: v.optional(v.string(), 'Exchange'),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        date: v.optional(v.string()),
        order: v.optional(OrderEnumSchema),
        prepost: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.string(), ';'),
        dp: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '-1',
        ),
        previous_close: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        adjust: v.optional(AdjustEnumSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/time_series/cross',
    describeRoute({
      description:
        'The Time Series Cross endpoint calculates and returns historical cross-rate data for exotic forex pairs, cryptocurrencies, or stocks (e.g., Apple Inc. price in Indian Rupees) on the fly. It provides metadata about the requested symbol and a time series array with Open, High, Low, and Close prices, sorted descending by time, enabling analysis of price history and market trends.',
      operationId: 'GetTimeSeriesCross',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetTimeSeriesCross200ResponseSchema) },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiBadRequestErrorResponseBodySchema) },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiUnauthorizedErrorResponseBodySchema) },
          },
          description: '',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiForbiddenErrorResponseBodySchema) },
          },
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
      summary: 'Time series cross',
      tags: ['market_data'],
    }),
    validator(
      'query',
      v.object({
        base: v.string(),
        base_type: v.optional(v.string()),
        base_exchange: v.optional(v.string()),
        base_mic_code: v.optional(v.string()),
        quote: v.string(),
        quote_type: v.optional(v.string()),
        quote_exchange: v.optional(v.string()),
        quote_mic_code: v.optional(v.string()),
        interval: IntervalEnumSchema,
        outputsize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.string(), ';'),
        prepost: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        adjust: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        dp: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '5',
        ),
        timezone: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
