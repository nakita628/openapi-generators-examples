import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { PlaySchema } from '../components'

export const playsHandler = new Hono().get(
  '/plays',
  describeRoute({
    description: 'Get play data and results',
    operationId: 'getPlays',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.array(PlaySchema)) } },
        description: 'successful operation',
      },
    },
    summary: 'Play by play data',
    tags: ['plays'],
  }),
  validator(
    'query',
    v.object({
      seasonType: v.optional(v.string(), 'regular'),
      year: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 2001 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(2001),
      ),
      week: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 16 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(16),
      ),
      team: v.optional(v.string()),
      offense: v.optional(v.string()),
      defense: v.optional(v.string()),
      conference: v.optional(v.string()),
      offenseConference: v.optional(v.string()),
      defenseConference: v.optional(v.string()),
      playType: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      classification: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
