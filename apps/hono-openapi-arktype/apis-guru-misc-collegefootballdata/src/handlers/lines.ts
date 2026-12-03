import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { GameLinesSchema } from '../components'

export const linesHandler = new Hono().get(
  '/lines',
  describeRoute({
    description: 'Closing betting lines',
    operationId: 'getLines',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type(GameLinesSchema).array()) } },
        description: 'successful operation',
      },
      '400': { description: 'error' },
    },
    summary: 'Betting lines',
    tags: ['betting'],
  }),
  validator(
    'query',
    type({
      'gameId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'year?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2013'),
      'week?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 16'),
      'seasonType?': 'string',
      'team?': 'string',
      'home?': 'string',
      'away?': 'string',
      'conference?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
