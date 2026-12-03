import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      match_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
