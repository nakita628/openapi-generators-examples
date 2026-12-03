import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const apiHandler = new Hono()
  .get(
    '/api/v1/games',
    describeRoute({
      description: 'all games (example parameters)',
      operationId: 'allGamesExampleParameters',
      responses: { '200': { description: '' } },
      summary: 'all games (example parameters)',
      tags: ['games'],
    }),
    validator(
      'query',
      z.object({
        'seasons[]': z
          .string()
          .meta({ examples: ['2018'] })
          .exactOptional(),
        'team_ids[]': z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/games/32881',
    describeRoute({
      description: 'specific game',
      operationId: 'specificGame',
      responses: { '200': { description: '' } },
      summary: 'specific game',
      tags: ['games'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/players',
    describeRoute({
      description: 'all players (search)',
      operationId: 'allPlayersSearch',
      responses: { '200': { description: '' } },
      summary: 'all players (search)',
      tags: ['players'],
    }),
    validator(
      'query',
      z.object({
        search: z
          .string()
          .meta({ examples: ['lebron'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/players/237',
    describeRoute({
      description: 'specific player',
      operationId: 'specificPlayer',
      responses: { '200': { description: '' } },
      summary: 'specific player',
      tags: ['players'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/stats',
    describeRoute({
      description: 'all stats (example parameters)',
      operationId: 'allStatsExampleParameters',
      responses: { '200': { description: '' } },
      summary: 'all stats (example parameters)',
      tags: ['stats'],
    }),
    validator(
      'query',
      z.object({
        'season[]': z
          .string()
          .meta({ examples: ['2018'] })
          .exactOptional(),
        'player_ids[]': z
          .string()
          .meta({ examples: ['237'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams',
    describeRoute({
      description: 'all teams',
      operationId: 'allTeams',
      responses: { '200': { description: '' } },
      summary: 'all teams',
      tags: ['teams'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams/1',
    describeRoute({
      description: 'specific team',
      operationId: 'specificTeam',
      responses: { '200': { description: '' } },
      summary: 'specific team',
      tags: ['teams'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
