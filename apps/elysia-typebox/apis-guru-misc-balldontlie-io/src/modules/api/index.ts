import { Elysia, t } from 'elysia'
import { ApiModel } from './model'

export const api = new Elysia()
  .get('/api/v1/games', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.allGamesExampleParametersQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['games'],
      summary: 'all games (example parameters)',
      description: 'all games (example parameters)',
      operationId: 'allGamesExampleParameters',
    },
  })
  .get('/api/v1/games/32881', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['games'],
      summary: 'specific game',
      description: 'specific game',
      operationId: 'specificGame',
    },
  })
  .get('/api/v1/players', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.allPlayersSearchQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['players'],
      summary: 'all players (search)',
      description: 'all players (search)',
      operationId: 'allPlayersSearch',
    },
  })
  .get('/api/v1/players/237', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['players'],
      summary: 'specific player',
      description: 'specific player',
      operationId: 'specificPlayer',
    },
  })
  .get('/api/v1/stats', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.allStatsExampleParametersQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['stats'],
      summary: 'all stats (example parameters)',
      description: 'all stats (example parameters)',
      operationId: 'allStatsExampleParameters',
    },
  })
  .get('/api/v1/teams', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['teams'],
      summary: 'all teams',
      description: 'all teams',
      operationId: 'allTeams',
    },
  })
  .get('/api/v1/teams/1', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['teams'],
      summary: 'specific team',
      description: 'specific team',
      operationId: 'specificTeam',
    },
  })
