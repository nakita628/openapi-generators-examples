import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        symbol: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        interval: IntervalEnumSchema,
        outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
        exchange: z.string().exactOptional(),
        mic_code: z.string().exactOptional(),
        country: z.string().exactOptional(),
        type: TypeEnumSchema.exactOptional(),
        timezone: z.string().default('Exchange').exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        date: z.string().exactOptional(),
        order: OrderEnumSchema.exactOptional(),
        prepost: z.stringbool().default(false).exactOptional(),
        format: FormatEnumSchema.exactOptional(),
        delimiter: z.string().default(';').exactOptional(),
        dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
        previous_close: z.stringbool().default(false).exactOptional(),
        adjust: AdjustEnumSchema.exactOptional(),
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
      z.object({
        base: z.string(),
        base_type: z.string().exactOptional(),
        base_exchange: z.string().exactOptional(),
        base_mic_code: z.string().exactOptional(),
        quote: z.string(),
        quote_type: z.string().exactOptional(),
        quote_exchange: z.string().exactOptional(),
        quote_mic_code: z.string().exactOptional(),
        interval: IntervalEnumSchema,
        outputsize: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        format: FormatEnumSchema.exactOptional(),
        delimiter: z.string().default(';').exactOptional(),
        prepost: z.stringbool().default(false).exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        adjust: z.stringbool().default(true).exactOptional(),
        dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
        timezone: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
