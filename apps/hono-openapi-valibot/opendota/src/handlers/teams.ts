import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TeamHeroesResponseSchema,
  TeamMatchObjectResponseSchema,
  TeamObjectResponseSchema,
  TeamPlayersResponseSchema,
} from '../components'

export const teamsHandler = new Hono()
  .get(
    '/teams',
    describeRoute({
      operationId: 'get_teams',
      summary: 'GET /teams',
      description: 'Get team data',
      tags: ['teams'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(v.array(TeamObjectResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:team_id',
    describeRoute({
      operationId: 'get_teams_by_team_id',
      summary: 'GET /teams/{team_id}',
      description: 'Get data for a team',
      tags: ['teams'],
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
      v.object({
        team_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:team_id/matches',
    describeRoute({
      operationId: 'get_teams_by_team_id_select_matches',
      summary: 'GET /teams/{team_id}/matches',
      description: 'Get matches for a team',
      tags: ['teams'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json; charset=utf-8': { schema: resolver(TeamMatchObjectResponseSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        team_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:team_id/players',
    describeRoute({
      operationId: 'get_teams_by_team_id_select_players',
      summary: 'GET /teams/{team_id}/players',
      description: 'Get players who have played for a team',
      tags: ['teams'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json; charset=utf-8': { schema: resolver(TeamPlayersResponseSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        team_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:team_id/heroes',
    describeRoute({
      operationId: 'get_teams_by_team_id_select_heroes',
      summary: 'GET /teams/{team_id}/heroes',
      description: 'Get heroes for a team',
      tags: ['teams'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json; charset=utf-8': { schema: resolver(TeamHeroesResponseSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        team_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
