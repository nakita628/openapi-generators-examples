import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PublicMatchesResponseSchema } from '../components'

export const publicMatchesHandler = new Hono().get(
  '/publicMatches',
  describeRoute({
    operationId: 'get_public_matches',
    summary: 'GET /publicMatches',
    description: 'Get list of randomly sampled public matches',
    tags: ['public matches'],
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json; charset=utf-8': {
            schema: resolver(z.array(PublicMatchesResponseSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    z.object({
      less_than_match_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      min_rank: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      max_rank: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
