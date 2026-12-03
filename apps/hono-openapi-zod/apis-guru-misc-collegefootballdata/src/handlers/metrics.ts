import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PlayWPSchema, PregameWPSchema } from '../components'

export const metricsHandler = new Hono()
  .get(
    '/metrics/wp',
    describeRoute({
      description: 'Win probability data',
      operationId: 'getWinProbabilityData',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(PlayWPSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Win probability chart data',
      tags: ['metrics'],
    }),
    validator(
      'query',
      z.object({
        gameId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
          content: { 'application/json': { schema: resolver(z.array(PregameWPSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Pregame win probability data',
      tags: ['metrics'],
    }),
    validator(
      'query',
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2001),
          )
          .exactOptional(),
        week: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(16),
          )
          .exactOptional(),
        team: z.string().exactOptional(),
        seasonType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
