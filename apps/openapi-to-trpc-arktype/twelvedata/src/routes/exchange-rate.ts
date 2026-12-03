import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FormatEnumSchema, GetExchangeRate200ResponseSchema } from '../components'

const t = initTRPC.create()

export const exchangeRateRouter = t.router({
  getExchangeRate: t.procedure
    .input(
      type({
        symbol: 'string',
        'date?': 'string',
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
        'timezone?': 'string',
      }),
    )
    .output(GetExchangeRate200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
