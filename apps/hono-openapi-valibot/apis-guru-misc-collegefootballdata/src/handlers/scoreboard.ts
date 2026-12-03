import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ScoreboardGameSchema } from '../components'

export const scoreboardHandler = new Hono().get(
  '/scoreboard',
  describeRoute({
    description: 'Get live game results',
    operationId: 'getScoreboard',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.array(ScoreboardGameSchema)) } },
        description: 'successful operation',
      },
      '400': { description: 'error' },
    },
    summary: 'Live game results (Patreon only)',
    tags: ['games'],
  }),
  validator('query', v.partial(v.object({ classification: v.string(), conference: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
