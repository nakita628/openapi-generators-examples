import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PlayerSchema } from '../components'

export const rosterHandler = new Hono().get(
  '/roster',
  describeRoute({
    description: 'Roster data',
    operationId: 'getRoster',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type(PlayerSchema).array()) } },
        description: 'successful operation',
      },
      '400': { description: 'error' },
    },
    summary: 'Team rosters',
    tags: ['teams'],
  }),
  validator(
    'query',
    type({
      'team?': 'string',
      'year?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2009'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
