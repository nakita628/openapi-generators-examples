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
  GetTimeSeriesWma200ResponseSchema,
  IntervalEnumSchema,
  TypeEnumSchema,
  OrderEnumSchema,
  FormatEnumSchema,
  AdjustEnumSchema,
  SeriesTypeEnumSchema,
} from '../components'

export const wmaHandler = new Hono().get(
  '/wma',
  describeRoute({
    description:
      'The Weighted Moving Average (WMA) endpoint calculates and returns the WMA values for a given security over a specified period. This endpoint provides a time series of weighted averages, where recent prices have a higher influence, allowing users to track and analyze short-term price trends effectively.',
    operationId: 'GetTimeSeriesWma',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(GetTimeSeriesWma200ResponseSchema) } },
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
    summary: 'Weighted moving average',
    tags: ['technical_indicator'],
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
      series_type: SeriesTypeEnumSchema.exactOptional(),
      time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
      include_ohlc: z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
