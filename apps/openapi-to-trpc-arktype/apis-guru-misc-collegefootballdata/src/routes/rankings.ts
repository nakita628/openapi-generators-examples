import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RankingWeekSchema } from '../components'

const t = initTRPC.create()

export const rankingsRouter = t.router({
  getRankings: t.procedure
    .input(
      type({
        year: 'number.integer >= 1936',
        'week?': 'number.integer >= 1 & number.integer <= 16',
        'seasonType?': 'string',
      }),
    )
    .output(type(RankingWeekSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
