import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            schema: resolver(v.array(MatchObjectResponseSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    v.partial(
      v.object({
        less_than_match_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
