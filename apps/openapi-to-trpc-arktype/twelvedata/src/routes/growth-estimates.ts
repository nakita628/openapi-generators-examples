import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetGrowthEstimates200ResponseSchema } from '../components'

const t = initTRPC.create()

export const growthEstimatesRouter = t.router({
  getGrowthEstimates: t.procedure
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
    .output(GetGrowthEstimates200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
