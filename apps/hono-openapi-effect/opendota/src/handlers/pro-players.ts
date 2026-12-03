import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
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
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PlayerObjectResponseSchema))),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
