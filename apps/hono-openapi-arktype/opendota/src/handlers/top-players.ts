import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PlayerObjectResponseSchema } from '../components'

export const topPlayersHandler = new Hono().get(
  '/topPlayers',
  describeRoute({
    operationId: 'get_top_players',
    summary: 'GET /topPlayers',
    description: 'Get list of highly ranked players',
    tags: ['top players'],
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json; charset=utf-8': {
            schema: resolver(type(PlayerObjectResponseSchema).array()),
          },
        },
      },
    },
  }),
  validator(
    'query',
    type({
      'turbo?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
