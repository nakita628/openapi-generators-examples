import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FormatEnumSchema,
  GetEarnings200ResponseSchema,
  PeriodEarningsEnumSchema,
  TypeEnumSchema,
} from '../components'

const t = initTRPC.create()

export const earningsRouter = t.router({
  getEarnings: t.procedure
    .input(
      type({
        'symbol?': 'string',
        'figi?': 'string',
        'isin?': 'string',
        'cusip?': 'string',
        'exchange?': 'string',
        'mic_code?': 'string',
        'country?': 'string',
        'type?': TypeEnumSchema,
        'period?': PeriodEarningsEnumSchema,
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
        'start_date?': 'string',
        'end_date?': 'string',
        'dp?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(GetEarnings200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
