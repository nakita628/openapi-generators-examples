import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OpeningExplorerMastersSchema } from '../components'

const t = initTRPC.create()

export const mastersRouter = t.router({
  getMasters: t.procedure
    .input(
      type({
        'fen?': 'string',
        'play?': 'string',
        'since?': 'string',
        'until?': 'string',
        'moves?': 'number.integer',
        'topGames?': 'number.integer <= 15',
      }),
    )
    .output(OpeningExplorerMastersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMastersPgnGameId: t.procedure.input(type({ gameId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
