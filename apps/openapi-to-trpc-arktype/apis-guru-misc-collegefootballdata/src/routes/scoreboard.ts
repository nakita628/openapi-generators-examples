import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ScoreboardGameSchema } from '../components'

const t = initTRPC.create()

export const scoreboardRouter = t.router({
  getScoreboard: t.procedure
    .input(type({ 'classification?': 'string', 'conference?': 'string' }))
    .output(type(ScoreboardGameSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
