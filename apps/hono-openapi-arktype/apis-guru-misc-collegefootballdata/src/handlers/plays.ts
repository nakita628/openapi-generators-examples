import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PlaySchema } from '../components'

export const playsHandler = new Hono().get(
  '/plays',
  describeRoute({
    description: 'Get play data and results',
    operationId: 'getPlays',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type(PlaySchema).array()) } },
        description: 'successful operation',
      },
    },
    summary: 'Play by play data',
    tags: ['plays'],
  }),
  validator(
    'query',
    type({
      'seasonType?': 'string',
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2001'),
      week: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 16'),
      'team?': 'string',
      'offense?': 'string',
      'defense?': 'string',
      'conference?': 'string',
      'offenseConference?': 'string',
      'defenseConference?': 'string',
      'playType?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'classification?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
