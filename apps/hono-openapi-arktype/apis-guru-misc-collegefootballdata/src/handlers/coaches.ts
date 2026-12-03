import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CoachSchema } from '../components'

export const coachesHandler = new Hono().get(
  '/coaches',
  describeRoute({
    description: 'Coaching history',
    operationId: 'getCoaches',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type(CoachSchema).array()) } },
        description: 'successful operation',
      },
    },
    summary: 'Coaching records and history',
    tags: ['coaches'],
  }),
  validator(
    'query',
    type({
      'firstName?': 'string',
      'lastName?': 'string',
      'team?': 'string',
      'year?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1869'),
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
