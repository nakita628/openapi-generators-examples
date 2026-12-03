import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PositionGroupRecruitingRatingSchema,
  RecruitSchema,
  TeamRecruitingRankSchema,
} from '../components'

export const recruitingHandler = new Hono()
  .get(
    '/recruiting/groups',
    describeRoute({
      description: 'Gets a list of aggregated statistics by team and position grouping',
      operationId: 'getRecruitingGroups',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(PositionGroupRecruitingRatingSchema).array()),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Recruit position group ratings',
      tags: ['recruiting'],
    }),
    validator(
      'query',
      type({
        'startYear?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2000'),
        'endYear?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2000'),
        'team?': 'string',
        'conference?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recruiting/players',
    describeRoute({
      description:
        'Get player recruiting rankings and data. Requires either a year or team to be specified.',
      operationId: 'getRecruitingPlayers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(RecruitSchema).array()) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Player recruiting ratings and rankings',
      tags: ['recruiting'],
    }),
    validator(
      'query',
      type({
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2000'),
        'classification?': 'string',
        'position?': 'string',
        'state?': 'string',
        'team?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recruiting/teams',
    describeRoute({
      description: 'Team recruiting rankings',
      operationId: 'getRecruitingTeams',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(TeamRecruitingRankSchema).array()) },
          },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Team recruiting rankings and ratings',
      tags: ['recruiting'],
    }),
    validator(
      'query',
      type({
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2000'),
        'team?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
