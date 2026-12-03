import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PositionGroupRecruitingRatingSchema,
  RecruitSchema,
  TeamRecruitingRankSchema,
} from '../components'

const t = initTRPC.create()

export const recruitingRouter = t.router({
  getRecruitingGroups: t.procedure
    .input(
      type({
        'startYear?': 'number.integer >= 2000',
        'endYear?': 'number.integer >= 2000',
        'team?': 'string',
        'conference?': 'string',
      }),
    )
    .output(type(PositionGroupRecruitingRatingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecruitingPlayers: t.procedure
    .input(
      type({
        'year?': 'number.integer >= 2000',
        'classification?': 'string',
        'position?': 'string',
        'state?': 'string',
        'team?': 'string',
      }),
    )
    .output(type(RecruitSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecruitingTeams: t.procedure
    .input(type({ 'year?': 'number.integer >= 2000', 'team?': 'string' }))
    .output(type(TeamRecruitingRankSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
