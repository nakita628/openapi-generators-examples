import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ParsedMatchesResponseSchema } from '../components'

export const parsedMatchesHandler = new Hono().get(
  '/parsedMatches',
  describeRoute({
    operationId: 'get_parsed_matches',
    summary: 'GET /parsedMatches',
    description: 'Get list of parsed match IDs',
    tags: ['parsed matches'],
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json; charset=utf-8': {
            schema: resolver(z.array(ParsedMatchesResponseSchema)),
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
