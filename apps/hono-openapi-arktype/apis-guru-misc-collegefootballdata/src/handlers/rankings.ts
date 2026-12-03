import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { RankingWeekSchema } from '../components'

export const rankingsHandler = new Hono().get(
  '/rankings',
  describeRoute({
    description: 'Poll rankings',
    operationId: 'getRankings',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type(RankingWeekSchema).array()) } },
        description: 'successful operation',
      },
      '400': { description: 'error' },
    },
    summary: 'Historical polls and rankings',
    tags: ['rankings'],
  }),
  validator(
    'query',
    type({
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1936'),
      'week?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 16'),
      'seasonType?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
