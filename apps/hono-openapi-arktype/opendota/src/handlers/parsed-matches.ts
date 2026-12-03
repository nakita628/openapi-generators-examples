import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
            schema: resolver(type(ParsedMatchesResponseSchema).array()),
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
