import { Elysia, t } from 'elysia'
import {
  AdvancedGameStatSchema,
  AdvancedSeasonStatSchema,
  PlayerSeasonStatSchema,
  TeamSeasonStatSchema,
} from '../../components/schemas'
import { StatsModel } from './model'

export const stats = new Elysia()
  .model({
    AdvancedGameStat: AdvancedGameStatSchema,
    AdvancedSeasonStat: AdvancedSeasonStatSchema,
    PlayerSeasonStat: PlayerSeasonStatSchema,
    TeamSeasonStat: TeamSeasonStatSchema,
  })
  .get('/stats/categories', () => { throw new Error('Not implemented') }, {
    response: { 200: StatsModel.getStatCategoriesResponse200 },
    detail: {
      tags: ['stats'],
      summary: 'Team stat categories',
      description: 'Stat category list',
      operationId: 'getStatCategories',
    },
  })
  .get('/stats/game/advanced', ({ query }) => { throw new Error('Not implemented') }, {
    query: StatsModel.getAdvancedTeamGameStatsQuery,
    response: { 200: StatsModel.getAdvancedTeamGameStatsResponse200, 400: t.Void() },
    detail: {
      tags: ['stats'],
      summary: 'Advanced team metrics by game',
      description: 'Advanced team game stats',
      operationId: 'getAdvancedTeamGameStats',
    },
  })
  .get('/stats/player/season', ({ query }) => { throw new Error('Not implemented') }, {
    query: StatsModel.getPlayerSeasonStatsQuery,
    response: { 200: StatsModel.getPlayerSeasonStatsResponse200, 400: t.Void() },
    detail: {
      tags: ['players'],
      summary: 'Player stats by season',
      description: 'Season player stats',
      operationId: 'getPlayerSeasonStats',
    },
  })
  .get('/stats/season', ({ query }) => { throw new Error('Not implemented') }, {
    query: StatsModel.getTeamSeasonStatsQuery,
    response: { 200: StatsModel.getTeamSeasonStatsResponse200, 400: t.Void() },
    detail: {
      tags: ['stats'],
      summary: 'Team statistics by season',
      description: 'Team season stats',
      operationId: 'getTeamSeasonStats',
    },
  })
  .get('/stats/season/advanced', ({ query }) => { throw new Error('Not implemented') }, {
    query: StatsModel.getAdvancedTeamSeasonStatsQuery,
    response: { 200: StatsModel.getAdvancedTeamSeasonStatsResponse200, 400: t.Void() },
    detail: {
      tags: ['stats'],
      summary: 'Advanced team metrics by season',
      description: 'Advanced team season stats',
      operationId: 'getAdvancedTeamSeasonStats',
    },
  })
