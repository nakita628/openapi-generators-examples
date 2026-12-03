import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DraftPickSchema, DraftPositionSchema, DraftTeamSchema } from '../components'

const t = initTRPC.create()

export const draftRouter = t.router({
  getDraftPicks: t.procedure
    .input(
      type({
        'year?': 'number.integer',
        'nflTeam?': 'string',
        'college?': 'string',
        'conference?': 'string',
        'position?': 'string',
      }),
    )
    .output(type(DraftPickSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDraftPositions: t.procedure.output(type(DraftPositionSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDraftTeams: t.procedure.output(type(DraftTeamSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
