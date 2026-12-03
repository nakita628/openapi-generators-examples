import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { PlayWPSchema, PregameWPSchema } from '../components'

export const metricsHandler = new Hono()
  .get(
    '/metrics/wp',
    describeRoute({
      description: 'Win probability data',
      operationId: 'getWinProbabilityData',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(PlayWPSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Win probability chart data',
      tags: ['metrics'],
    }),
    validator(
      'query',
      v.object({
        gameId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/wp/pregame',
    describeRoute({
      description: 'Pregame win probabilities',
      operationId: 'getPregameWinProbabilities',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(PregameWPSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Pregame win probability data',
      tags: ['metrics'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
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
          team: v.string(),
          seasonType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
