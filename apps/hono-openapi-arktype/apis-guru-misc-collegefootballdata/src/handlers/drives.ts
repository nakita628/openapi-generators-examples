import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DriveSchema } from '../components'

export const drivesHandler = new Hono().get(
  '/drives',
  describeRoute({
    description: 'Get game drives',
    operationId: 'getDrives',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type(DriveSchema).array()) } },
        description: 'successful operation',
      },
    },
    summary: 'Drive data and results',
    tags: ['drives'],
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
      'week?': type('string')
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
      'classification?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
