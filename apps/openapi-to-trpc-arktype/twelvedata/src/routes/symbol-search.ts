import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetSymbolSearch200ResponseSchema } from '../components'

const t = initTRPC.create()

export const symbolSearchRouter = t.router({
  getSymbolSearch: t.procedure
    .input(
      type({
        symbol: 'string',
        'outputsize?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 120n || ctx.mustBe('at most 120')),
        'show_plan?': 'boolean',
      }),
    )
    .output(GetSymbolSearch200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
