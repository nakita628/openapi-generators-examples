import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { TeamSchema, TeamMatchupSchema } from '../components'

export const teamsHandler = new Hono()
  .get(
    '/teams',
    describeRoute({
      description: 'Get team information',
      operationId: 'getTeams',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TeamSchema).array()) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Team information',
      tags: ['teams'],
    }),
    validator('query', type({ 'conference?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/fbs',
    describeRoute({
      description: 'Information on major division teams',
      operationId: 'getFbsTeams',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TeamSchema).array()) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'FBS team list',
      tags: ['teams'],
    }),
    validator(
      'query',
      type({
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1869'),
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
      type({
        team1: 'string',
        team2: 'string',
        'minYear?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1869'),
        'maxYear?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1869'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
