import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { GameLinesSchema } from '../components'

export const linesHandler = new Hono().get(
  '/lines',
  describeRoute({
    description: 'Closing betting lines',
    operationId: 'getLines',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.array(GameLinesSchema)) } },
        description: 'successful operation',
      },
      '400': { description: 'error' },
    },
    summary: 'Betting lines',
    tags: ['betting'],
  }),
  validator(
    'query',
    v.object({
      gameId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      year: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 2013 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(2013),
        ),
      ),
      week: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 16 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(16),
        ),
      ),
      seasonType: v.optional(v.string(), 'regular'),
      team: v.optional(v.string()),
      home: v.optional(v.string()),
      away: v.optional(v.string()),
      conference: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
