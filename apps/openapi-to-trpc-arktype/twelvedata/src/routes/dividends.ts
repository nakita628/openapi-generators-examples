import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetDividends200ResponseSchema, RangeEnumSchema } from '../components'

const t = initTRPC.create()

export const dividendsRouter = t.router({
  getDividends: t.procedure
    .input(
      type({
        'symbol?': 'string',
        'figi?': 'string',
        'isin?': 'string',
        'cusip?': 'string',
        'exchange?': 'string',
        'mic_code?': 'string',
        'country?': 'string',
        'range?': RangeEnumSchema,
        'start_date?': 'string',
        'end_date?': 'string',
        'adjust?': 'boolean',
      }),
    )
    .output(GetDividends200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
