import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AdvancedGameStatSchema,
  AdvancedSeasonStatSchema,
  PlayerSeasonStatSchema,
  TeamSeasonStatSchema,
} from '../components'

const t = initTRPC.create()

export const statsRouter = t.router({
  getStatsCategories: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStatsGameAdvanced: t.procedure
    .input(
      type({
        'year?': 'number.integer >= 2001',
        'week?': 'number.integer >= 1 & number.integer <= 16',
        'team?': 'string',
        'opponent?': 'string',
        'excludeGarbageTime?': 'boolean',
        'seasonType?': 'string',
      }),
    )
    .output(type(AdvancedGameStatSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsPlayerSeason: t.procedure
    .input(
      type({
        year: 'number.integer',
        'team?': 'string',
        'conference?': 'string',
        'startWeek?': 'number.integer',
        'endWeek?': 'number.integer',
        'seasonType?': 'string',
        'category?': 'string',
      }),
    )
    .output(type(PlayerSeasonStatSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsSeason: t.procedure
    .input(
      type({
        'year?': 'number.integer >= 2001',
        'team?': 'string',
        'conference?': 'string',
        'startWeek?': 'number.integer >= 1 & number.integer <= 16',
        'endWeek?': 'number.integer >= 1 & number.integer <= 16',
      }),
    )
    .output(type(TeamSeasonStatSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsSeasonAdvanced: t.procedure
    .input(
      type({
        'year?': 'number.integer >= 2001',
        'team?': 'string',
        'excludeGarbageTime?': 'boolean',
        'startWeek?': 'number.integer >= 1 & number.integer <= 16',
        'endWeek?': 'number.integer >= 1 & number.integer <= 16',
      }),
    )
    .output(type(AdvancedSeasonStatSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
