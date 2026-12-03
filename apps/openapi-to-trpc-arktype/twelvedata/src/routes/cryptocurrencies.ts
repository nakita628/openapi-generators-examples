import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FormatEnumSchema, GetCryptocurrencies200ResponseSchema } from '../components'

const t = initTRPC.create()

export const cryptocurrenciesRouter = t.router({
  getCryptocurrencies: t.procedure
    .input(
      type({
        'symbol?': 'string',
        'exchange?': 'string',
        'currency_base?': 'string',
        'currency_quote?': 'string',
        'format?': FormatEnumSchema,
        'delimiter?': 'string',
        'page?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'outputsize?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(GetCryptocurrencies200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
