import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  LeagueObjectResponseSchema,
  MatchObjectResponseSchema,
  TeamObjectResponseSchema,
} from '../components'

export const leaguesHandler = new Hono()
  .get(
    '/leagues',
    describeRoute({
      operationId: 'get_leagues',
      summary: 'GET /leagues',
      description: 'Get league data',
      tags: ['leagues'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(type(LeagueObjectResponseSchema).array()),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/leagues/:league_id',
    describeRoute({
      operationId: 'get_leagues_by_league_id',
      summary: 'GET /leagues/{league_id}',
      description: 'Get data for a league',
      tags: ['leagues'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(type(LeagueObjectResponseSchema).array()),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        league_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/leagues/:league_id/matches',
    describeRoute({
      operationId: 'get_leagues_by_league_id_select_matches',
      summary: 'GET /leagues/{league_id}/matches',
      description: 'Get matches for a league (excluding amateur leagues)',
      tags: ['leagues'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json; charset=utf-8': { schema: resolver(MatchObjectResponseSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        league_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/leagues/:league_id/matchIds',
    describeRoute({
      operationId: 'get_leagues_by_league_id_select_match_ids',
      summary: 'GET /leagues/{league_id}/matchIds',
      description: 'Get match IDs for a league (including amateur leagues)',
      tags: ['leagues'],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json; charset=utf-8': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    validator(
      'param',
      type({
        league_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/leagues/:league_id/teams',
    describeRoute({
      operationId: 'get_leagues_by_league_id_select_teams',
      summary: 'GET /leagues/{league_id}/teams',
      description: 'Get teams for a league',
      tags: ['leagues'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json; charset=utf-8': { schema: resolver(TeamObjectResponseSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        league_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
