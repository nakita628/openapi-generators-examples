import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
        content: { 'application/json; charset=utf-8': { schema: resolver(v.array(v.object({}))) } },
      },
    },
  }),
  validator(
    'query',
    v.partial(
      v.object({
        teamA: v.pipe(
          v.unknown(),
          v.metadata({ type: 'array', items: { type: 'integer' } }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
        teamB: v.pipe(
          v.unknown(),
          v.metadata({ type: 'array', items: { type: 'integer' } }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
