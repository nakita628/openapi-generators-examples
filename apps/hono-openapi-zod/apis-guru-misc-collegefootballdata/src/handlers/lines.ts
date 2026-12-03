import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { GameLinesSchema } from '../components'

export const linesHandler = new Hono().get(
  '/lines',
  describeRoute({
    description: 'Closing betting lines',
    operationId: 'getLines',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.array(GameLinesSchema)) } },
        description: 'successful operation',
      },
      '400': { description: 'error' },
    },
    summary: 'Betting lines',
    tags: ['betting'],
  }),
  validator(
    'query',
    z.object({
      gameId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(2013),
        )
        .exactOptional(),
      week: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(16),
        )
        .exactOptional(),
      seasonType: z.string().default('regular').exactOptional(),
      team: z.string().exactOptional(),
      home: z.string().exactOptional(),
      away: z.string().exactOptional(),
      conference: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
