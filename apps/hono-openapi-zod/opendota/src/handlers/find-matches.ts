import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const findMatchesHandler = new Hono().get(
  '/findMatches',
  describeRoute({
    operationId: 'get_find_matches',
    summary: 'GET /',
    description: 'Finds recent matches by heroes played',
    tags: ['findMatches'],
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json; charset=utf-8': { schema: resolver(z.array(z.object({}))) } },
      },
    },
  }),
  validator(
    'query',
    z.object({
      teamA: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        )
        .exactOptional(),
      teamB: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
