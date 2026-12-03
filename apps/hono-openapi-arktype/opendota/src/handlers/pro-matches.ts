import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { MatchObjectResponseSchema } from '../components'

export const proMatchesHandler = new Hono().get(
  '/proMatches',
  describeRoute({
    operationId: 'get_pro_matches',
    summary: 'GET /proMatches',
    description: 'Get list of pro matches',
    tags: ['pro matches'],
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json; charset=utf-8': {
            schema: resolver(type(MatchObjectResponseSchema).array()),
          },
        },
      },
    },
  }),
  validator(
    'query',
    type({
      'less_than_match_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
