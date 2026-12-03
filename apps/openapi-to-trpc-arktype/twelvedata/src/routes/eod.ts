import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetEod200ResponseSchema, TypeEnumSchema } from '../components'

const t = initTRPC.create()

export const eodRouter = t.router({
  getEod: t.procedure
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
        'date?': 'string',
        'prepost?': 'boolean',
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
    .output(GetEod200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
