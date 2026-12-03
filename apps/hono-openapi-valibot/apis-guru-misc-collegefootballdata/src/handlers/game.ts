import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
