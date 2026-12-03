import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetRecommendations200ResponseSchema } from '../components'

const t = initTRPC.create()

export const recommendationsRouter = t.router({
  getRecommendations: t.procedure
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
    .output(GetRecommendations200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
