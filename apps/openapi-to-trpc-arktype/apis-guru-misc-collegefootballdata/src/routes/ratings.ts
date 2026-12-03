import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConferenceSPRatingSchema,
  TeamEloRatingSchema,
  TeamSPRatingSchema,
  TeamSRSRatingSchema,
} from '../components'

const t = initTRPC.create()

export const ratingsRouter = t.router({
  getRatingsElo: t.procedure
    .input(
      type({
        'year?': 'number.integer',
        'week?': 'number.integer',
        'team?': 'string',
        'conference?': 'string',
      }),
    )
    .output(type(TeamEloRatingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRatingsSp: t.procedure
    .input(type({ 'year?': 'number.integer >= 1970', 'team?': 'string' }))
    .output(type(TeamSPRatingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRatingsSpConferences: t.procedure
    .input(type({ 'year?': 'number.integer >= 1970', 'conference?': 'string' }))
    .output(type(ConferenceSPRatingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRatingsSrs: t.procedure
    .input(type({ 'year?': 'number.integer >= 1897', 'team?': 'string', 'conference?': 'string' }))
    .output(type(TeamSRSRatingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
