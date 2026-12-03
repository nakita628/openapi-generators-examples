import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { BoxScoreSchema } from '../components'

export const gameHandler = new Hono().get(
  '/game/box/advanced',
  describeRoute({
    description: 'Get advanced box score data',
    operationId: 'getAdvancedBoxScore',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(BoxScoreSchema) } },
        description: 'successful operation',
      },
    },
    summary: 'Advanced box scores',
    tags: ['games'],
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
