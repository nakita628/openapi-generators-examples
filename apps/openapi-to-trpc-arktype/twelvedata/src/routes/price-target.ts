import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetPriceTarget200ResponseSchema } from '../components'

const t = initTRPC.create()

export const priceTargetRouter = t.router({
  getPriceTarget: t.procedure
    .input(
      type({
        'symbol?': 'string',
        'figi?': 'string',
        'isin?': 'string',
        'cusip?': 'string',
        'country?': 'string',
        'exchange?': 'string',
        'mic_code?': 'string',
      }),
    )
    .output(GetPriceTarget200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
