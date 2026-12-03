import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { TeamRecordSchema } from '../components'

export const recordsHandler = new Hono().get(
  '/records',
  describeRoute({
    description: 'Get team records by year',
    operationId: 'getTeamRecords',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type(TeamRecordSchema).array()) } },
        description: 'successful operation',
      },
      '400': { description: 'error' },
    },
    summary: 'Team records',
    tags: ['games'],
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
      'team?': 'string',
      'conference?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
