import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { MatchResponseSchema } from '../components'

export const matchesHandler = new Hono().get(
  '/matches/:match_id',
  describeRoute({
    operationId: 'get_matches_by_match_id',
    summary: 'GET /matches/{match_id}',
    description: 'Match data',
    tags: ['matches'],
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json; charset=utf-8': { schema: resolver(MatchResponseSchema) } },
      },
    },
  }),
  validator(
    'param',
    type({
      match_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
