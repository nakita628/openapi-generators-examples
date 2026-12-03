import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      match_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
