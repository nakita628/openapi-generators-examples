import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GameMediaSchema,
  GameSchema,
  GameWeatherSchema,
  PlayerGameSchema,
  TeamGameSchema,
} from '../components'

const t = initTRPC.create()

export const gamesRouter = t.router({
  getGames: t.procedure
    .input(
      type({
        year: 'number.integer >= 1869',
        'week?': 'number.integer >= 1 & number.integer <= 16',
        'seasonType?': 'string',
        'team?': 'string',
        'home?': 'string',
        'away?': 'string',
        'conference?': 'string',
        'division?': 'string',
        'id?': 'number.integer',
      }),
    )
    .output(type(GameSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesMedia: t.procedure
    .input(
      type({
        year: 'number.integer >= 2001',
        'week?': 'number.integer >= 1 & number.integer <= 16',
        'seasonType?': 'string',
        'team?': 'string',
        'conference?': 'string',
        'mediaType?': 'string',
        'classification?': 'string',
      }),
    )
    .output(type(GameMediaSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesPlayers: t.procedure
    .input(
      type({
        year: 'number.integer >= 2001',
        'week?': 'number.integer >= 1 & number.integer <= 16',
        'seasonType?': 'string',
        'team?': 'string',
        'conference?': 'string',
        'category?': 'string',
        'gameId?': 'number.integer',
      }),
    )
    .output(type(PlayerGameSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesTeams: t.procedure
    .input(
      type({
        year: 'number.integer >= 2001',
        'week?': 'number.integer >= 1 & number.integer <= 16',
        'seasonType?': 'string',
        'team?': 'string',
        'conference?': 'string',
        'gameId?': 'number.integer',
        'classification?': 'string',
      }),
    )
    .output(type(TeamGameSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesWeather: t.procedure
    .input(
      type({
        'gameId?': 'number.integer',
        'year?': 'number.integer >= 2001',
        'week?': 'number.integer >= 1 & number.integer <= 16',
        'seasonType?': 'string',
        'team?': 'string',
        'conference?': 'string',
        'classification?': 'string',
      }),
    )
    .output(type(GameWeatherSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
