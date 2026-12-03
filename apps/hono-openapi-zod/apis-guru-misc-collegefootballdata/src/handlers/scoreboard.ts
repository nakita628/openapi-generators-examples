import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ScoreboardGameSchema } from '../components'

export const scoreboardHandler = new Hono().get(
  '/scoreboard',
  describeRoute({
    description: 'Get live game results',
    operationId: 'getScoreboard',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.array(ScoreboardGameSchema)) } },
        description: 'successful operation',
      },
      '400': { description: 'error' },
    },
    summary: 'Live game results (Patreon only)',
    tags: ['games'],
  }),
  validator(
    'query',
    z.object({
      classification: z.string().exactOptional(),
      conference: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
