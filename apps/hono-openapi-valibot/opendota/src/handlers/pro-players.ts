import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
import { PlayerObjectResponseSchema } from '../components'

export const proPlayersHandler = new Hono().get(
  '/proPlayers',
  describeRoute({
    operationId: 'get_pro_players',
    summary: 'GET /proPlayers',
    description: 'Get list of pro players',
    tags: ['pro players'],
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json; charset=utf-8': {
            schema: resolver(v.array(PlayerObjectResponseSchema)),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
