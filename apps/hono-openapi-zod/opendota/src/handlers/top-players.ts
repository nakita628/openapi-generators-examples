import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            schema: resolver(z.array(PlayerObjectResponseSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    z.object({
      turbo: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
