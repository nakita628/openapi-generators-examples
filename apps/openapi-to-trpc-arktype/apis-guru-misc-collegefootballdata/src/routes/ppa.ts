import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GamePPASchema,
  PlayerGamePPASchema,
  PlayerSeasonPPASchema,
  PredictedPointsSchema,
  TeamPPASchema,
} from '../components'

const t = initTRPC.create()

export const ppaRouter = t.router({
  getPpaGames: t.procedure
    .input(
      type({
        year: 'number.integer >= 2001',
        'week?': 'number.integer >= 1 & number.integer <= 16',
        'team?': 'string',
        'conference?': 'string',
        'excludeGarbageTime?': 'boolean',
        'seasonType?': 'string',
      }),
    )
    .output(type(GamePPASchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPpaPlayersGames: t.procedure
    .input(
      type({
        'year?': 'number.integer >= 2013',
        'week?': 'number.integer >= 1 & number.integer <= 16',
        'team?': 'string',
        'position?': 'string',
        'playerId?': 'number.integer',
        'threshold?': 'string',
        'excludeGarbageTime?': 'boolean',
        'seasonType?': 'string',
      }),
    )
    .output(type(PlayerGamePPASchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPpaPlayersSeason: t.procedure
    .input(
      type({
        'year?': 'number.integer >= 2013',
        'team?': 'string',
        'conference?': 'string',
        'position?': 'string',
        'playerId?': 'number.integer',
        'threshold?': 'string',
        'excludeGarbageTime?': 'boolean',
      }),
    )
    .output(type(PlayerSeasonPPASchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPpaPredicted: t.procedure
    .input(
      type({
        down: 'number.integer >= 1 & number.integer <= 4',
        distance: 'number.integer >= 1 & number.integer <= 99',
      }),
    )
    .output(type(PredictedPointsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPpaTeams: t.procedure
    .input(
      type({
        'year?': 'number.integer >= 2001',
        'team?': 'string',
        'conference?': 'string',
        'excludeGarbageTime?': 'boolean',
      }),
    )
    .output(type(TeamPPASchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
