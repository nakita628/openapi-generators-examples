import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              schema: resolver(z.array(LeagueObjectResponseSchema)),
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
              schema: resolver(z.array(LeagueObjectResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        league_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        league_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
          content: { 'application/json; charset=utf-8': { schema: resolver(z.array(z.string())) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        league_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        league_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
