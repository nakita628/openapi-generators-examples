import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PlayWPSchema, PregameWPSchema } from '../components'

export const metricsHandler = new Hono()
  .get(
    '/metrics/wp',
    describeRoute({
      description: 'Win probability data',
      operationId: 'getWinProbabilityData',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PlayWPSchema).array()) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Win probability chart data',
      tags: ['metrics'],
    }),
    validator(
      'query',
      type({
        gameId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/wp/pregame',
    describeRoute({
      description: 'Pregame win probabilities',
      operationId: 'getPregameWinProbabilities',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PregameWPSchema).array()) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Pregame win probability data',
      tags: ['metrics'],
    }),
    validator(
      'query',
      type({
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2001'),
        'week?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 16'),
        'team?': 'string',
        'seasonType?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
