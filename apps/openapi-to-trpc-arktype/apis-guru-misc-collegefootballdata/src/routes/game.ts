import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BoxScoreSchema } from '../components'

const t = initTRPC.create()

export const gameRouter = t.router({
  getGameBoxAdvanced: t.procedure
    .input(type({ gameId: 'number.integer' }))
    .output(BoxScoreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
