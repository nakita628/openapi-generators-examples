import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AdjustEnumSchema,
  FormatEnumSchema,
  GetTimeSeries200ResponseSchema,
  GetTimeSeriesCross200ResponseSchema,
  IntervalEnumSchema,
  OrderEnumSchema,
  TypeEnumSchema,
} from '../components'

const t = initTRPC.create()

export const timeSeriesRouter = t.router({
  getTimeSeries: t.procedure
    .input(
      type({
        'symbol?': 'string',
        'isin?': 'string',
        'figi?': 'string',
        'cusip?': 'string',
        interval: IntervalEnumSchema,
        'outputsize?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'exchange?': 'string',
        'mic_code?': 'string',
        'country?': 'string',
        'type?': TypeEnumSchema,
        'timezone?': 'string',
        'start_date?': 'string',
        'end_date?': 'string',
        'date?': 'string',
        'order?': OrderEnumSchema,
        'prepost?': 'boolean',
        'format?': FormatEnumSchema,
        'delimiter?': 'string',
        'dp?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'previous_close?': 'boolean',
        'adjust?': AdjustEnumSchema,
      }),
    )
    .output(GetTimeSeries200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimeSeriesCross: t.procedure
    .input(
      type({
        base: 'string',
        'base_type?': 'string',
        'base_exchange?': 'string',
        'base_mic_code?': 'string',
        quote: 'string',
        'quote_type?': 'string',
        'quote_exchange?': 'string',
        'quote_mic_code?': 'string',
        interval: IntervalEnumSchema,
        'outputsize?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'format?': FormatEnumSchema,
        'delimiter?': 'string',
        'prepost?': 'boolean',
        'start_date?': 'string',
        'end_date?': 'string',
        'adjust?': 'boolean',
        'dp?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'timezone?': 'string',
      }),
    )
    .output(GetTimeSeriesCross200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
