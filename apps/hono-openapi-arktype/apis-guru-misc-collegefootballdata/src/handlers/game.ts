import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      gameId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
