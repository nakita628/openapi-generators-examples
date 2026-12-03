import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PlayStatSchema, PlayStatTypeSchema, PlayTypeSchema } from '../components'

const t = initTRPC.create()

export const playRouter = t.router({
  getPlayStatTypes: t.procedure.output(type(PlayStatTypeSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlayStats: t.procedure
    .input(
      type({
        'year?': 'number.integer >= 2013',
        'week?': 'number.integer >= 1 & number.integer <= 16',
        'team?': 'string',
        'gameId?': 'number.integer',
        'athleteId?': 'number.integer',
        'statTypeId?': 'number.integer',
        'seasonType?': 'string',
        'conference?': 'string',
      }),
    )
    .output(type(PlayStatSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayTypes: t.procedure.output(type(PlayTypeSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
