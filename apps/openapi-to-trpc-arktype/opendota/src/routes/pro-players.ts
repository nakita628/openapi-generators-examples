import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PlayerObjectResponseSchema } from '../components'

const t = initTRPC.create()

export const proPlayersRouter = t.router({
  getProPlayers: t.procedure.output(type(PlayerObjectResponseSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
