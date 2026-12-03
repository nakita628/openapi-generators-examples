import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { TeamSchema, TeamMatchupSchema } from '../components'

export const teamsHandler = new Hono()
  .get(
    '/teams',
    describeRoute({
      description: 'Get team information',
      operationId: 'getTeams',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(TeamSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Team information',
      tags: ['teams'],
    }),
    validator('query', z.object({ conference: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/fbs',
    describeRoute({
      description: 'Information on major division teams',
      operationId: 'getFbsTeams',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(TeamSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'FBS team list',
      tags: ['teams'],
    }),
    validator(
      'query',
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1869),
          )
          .exactOptional(),
      }),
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
      z.object({
        team1: z.string(),
        team2: z.string(),
        minYear: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1869),
          )
          .exactOptional(),
        maxYear: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1869),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
