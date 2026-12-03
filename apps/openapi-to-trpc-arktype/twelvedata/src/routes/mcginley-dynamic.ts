import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AdjustEnumSchema,
  FormatEnumSchema,
  GetTimeSeriesMcGinleyDynamic200ResponseSchema,
  IntervalEnumSchema,
  OrderEnumSchema,
  TypeEnumSchema,
} from '../components'

const t = initTRPC.create()

export const mcginleyDynamicRouter = t.router({
  getMcginleyDynamic: t.procedure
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
        'time_period?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_ohlc?': 'boolean',
      }),
    )
    .output(GetTimeSeriesMcGinleyDynamic200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
