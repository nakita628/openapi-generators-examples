import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetStatistics200ResponseSchema } from '../components'

const t = initTRPC.create()

export const statisticsRouter = t.router({
  getStatistics: t.procedure
    .input(
      type({
        'symbol?': 'string',
        'figi?': 'string',
        'isin?': 'string',
        'cusip?': 'string',
        'exchange?': 'string',
        'mic_code?': 'string',
        'country?': 'string',
      }),
    )
    .output(GetStatistics200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
