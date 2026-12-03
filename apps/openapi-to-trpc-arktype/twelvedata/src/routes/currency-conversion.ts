import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FormatEnumSchema, GetCurrencyConversion200ResponseSchema } from '../components'

const t = initTRPC.create()

export const currencyConversionRouter = t.router({
  getCurrencyConversion: t.procedure
    .input(
      type({
        symbol: 'string',
        amount: 'number',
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
    .output(GetCurrencyConversion200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
