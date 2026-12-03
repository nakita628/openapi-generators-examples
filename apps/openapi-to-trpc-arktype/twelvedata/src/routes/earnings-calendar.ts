import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FormatEnumSchema, GetEarningsCalendar200ResponseSchema } from '../components'

const t = initTRPC.create()

export const earningsCalendarRouter = t.router({
  getEarningsCalendar: t.procedure
    .input(
      type({
        'exchange?': 'string',
        'mic_code?': 'string',
        'country?': 'string',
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
    .output(GetEarningsCalendar200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
