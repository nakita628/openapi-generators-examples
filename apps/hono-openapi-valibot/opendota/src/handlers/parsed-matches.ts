import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            schema: resolver(v.array(ParsedMatchesResponseSchema)),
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
