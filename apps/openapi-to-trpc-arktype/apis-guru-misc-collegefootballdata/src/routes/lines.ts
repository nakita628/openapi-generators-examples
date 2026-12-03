import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GameLinesSchema } from '../components'

const t = initTRPC.create()

export const linesRouter = t.router({
  getLines: t.procedure
    .input(
      type({
        'gameId?': 'number.integer',
        'year?': 'number.integer >= 2013',
        'week?': 'number.integer >= 1 & number.integer <= 16',
        'seasonType?': 'string',
        'team?': 'string',
        'home?': 'string',
        'away?': 'string',
        'conference?': 'string',
      }),
    )
    .output(type(GameLinesSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
