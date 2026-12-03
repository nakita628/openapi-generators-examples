import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PlaySchema } from '../components'

const t = initTRPC.create()

export const playsRouter = t.router({
  getPlays: t.procedure
    .input(
      type({
        'seasonType?': 'string',
        year: 'number.integer >= 2001',
        week: 'number.integer >= 1 & number.integer <= 16',
        'team?': 'string',
        'offense?': 'string',
        'defense?': 'string',
        'conference?': 'string',
        'offenseConference?': 'string',
        'defenseConference?': 'string',
        'playType?': 'number.integer',
        'classification?': 'string',
      }),
    )
    .output(type(PlaySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
