import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { TeamTalentSchema } from '../components'

export const talentHandler = new Hono().get(
  '/talent',
  describeRoute({
    description: 'Team talent composite',
    operationId: 'getTalent',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type(TeamTalentSchema).array()) } },
        description: 'successful operation',
      },
      '400': { description: 'error' },
    },
    summary: 'Team talent composite rankings',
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
        .to('number.integer >= 2015'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
