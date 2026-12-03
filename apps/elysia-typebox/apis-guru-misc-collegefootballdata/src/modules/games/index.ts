import { Elysia, t } from 'elysia'
import {
  GameSchema,
  GameMediaSchema,
  GameWeatherSchema,
  PlayerGameSchema,
  TeamGameSchema,
} from '../../components/schemas'
import { GamesModel } from './model'

export const games = new Elysia()
  .model({
    Game: GameSchema,
    GameMedia: GameMediaSchema,
    GameWeather: GameWeatherSchema,
    PlayerGame: PlayerGameSchema,
    TeamGame: TeamGameSchema,
  })
  .get('/games', ({ query }) => { throw new Error('Not implemented') }, {
    query: GamesModel.getGamesQuery,
    response: { 200: GamesModel.getGamesResponse200, 400: t.Void() },
    detail: {
      tags: ['games'],
      summary: 'Games and results',
      description: 'Get game results',
      operationId: 'getGames',
    },
  })
  .get('/games/media', ({ query }) => { throw new Error('Not implemented') }, {
    query: GamesModel.getGameMediaQuery,
    response: { 200: GamesModel.getGameMediaResponse200, 400: t.Void() },
    detail: {
      tags: ['games'],
      summary: 'Game media information and schedules',
      description: 'Game media information (TV, radio, etc)',
      operationId: 'getGameMedia',
    },
  })
  .get('/games/players', ({ query }) => { throw new Error('Not implemented') }, {
    query: GamesModel.getPlayerGameStatsQuery,
    response: { 200: GamesModel.getPlayerGameStatsResponse200, 400: t.Void() },
    detail: {
      tags: ['games'],
      summary: 'Player game stats',
      description: 'Player stats broken down by game',
      operationId: 'getPlayerGameStats',
    },
  })
  .get('/games/teams', ({ query }) => { throw new Error('Not implemented') }, {
    query: GamesModel.getTeamGameStatsQuery,
    response: { 200: GamesModel.getTeamGameStatsResponse200, 400: t.Void() },
    detail: {
      tags: ['games'],
      summary: 'Team game stats',
      description: 'Team stats broken down by game',
      operationId: 'getTeamGameStats',
    },
  })
  .get('/games/weather', ({ query }) => { throw new Error('Not implemented') }, {
    query: GamesModel.getGameWeatherQuery,
    response: { 200: GamesModel.getGameWeatherResponse200, 400: t.Void() },
    detail: {
      tags: ['games'],
      summary: 'Game weather information (Patreon only)',
      description: 'Weather information for the hour of kickoff',
      operationId: 'getGameWeather',
    },
  })
