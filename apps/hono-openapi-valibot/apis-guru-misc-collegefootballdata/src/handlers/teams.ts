import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { TeamSchema, TeamMatchupSchema } from '../components'

export const teamsHandler = new Hono()
  .get(
    '/teams',
    describeRoute({
      description: 'Get team information',
      operationId: 'getTeams',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(TeamSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Team information',
      tags: ['teams'],
    }),
    validator('query', v.partial(v.object({ conference: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/fbs',
    describeRoute({
      description: 'Information on major division teams',
      operationId: 'getFbsTeams',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(TeamSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'FBS team list',
      tags: ['teams'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          year: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1869 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1869),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/matchup',
    describeRoute({
      description: 'Matchup history',
      operationId: 'getTeamMatchup',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TeamMatchupSchema) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Team matchup history',
      tags: ['teams'],
    }),
    validator(
      'query',
      v.object({
        team1: v.string(),
        team2: v.string(),
        minYear: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1869 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1869),
          ),
        ),
        maxYear: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1869 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1869),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
