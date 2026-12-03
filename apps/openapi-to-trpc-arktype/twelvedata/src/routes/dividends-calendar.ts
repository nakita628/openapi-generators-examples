import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DividendsCalendarItemSchema } from '../components'

const t = initTRPC.create()

export const dividendsCalendarRouter = t.router({
  getDividendsCalendar: t.procedure
    .input(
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
        'outputsize?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type(DividendsCalendarItemSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
