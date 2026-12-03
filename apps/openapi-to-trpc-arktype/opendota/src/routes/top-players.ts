import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PlayerObjectResponseSchema } from '../components'

const t = initTRPC.create()

export const topPlayersRouter = t.router({
  getTopPlayers: t.procedure
    .input(type({ 'turbo?': 'number.integer' }))
    .output(type(PlayerObjectResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
