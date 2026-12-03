import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ScoreboardGameSchema } from '../components'

export const scoreboardHandler = new Hono().get(
  '/scoreboard',
  describeRoute({
    description: 'Get live game results',
    operationId: 'getScoreboard',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type(ScoreboardGameSchema).array()) } },
        description: 'successful operation',
      },
      '400': { description: 'error' },
    },
    summary: 'Live game results (Patreon only)',
    tags: ['games'],
  }),
  validator('query', type({ 'classification?': 'string', 'conference?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
