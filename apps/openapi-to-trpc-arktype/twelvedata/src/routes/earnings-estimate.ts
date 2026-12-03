import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetEarningsEstimate200ResponseSchema } from '../components'

const t = initTRPC.create()

export const earningsEstimateRouter = t.router({
  getEarningsEstimate: t.procedure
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
    .output(GetEarningsEstimate200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
