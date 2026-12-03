import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            schema: resolver(v.array(PlayerObjectResponseSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    v.partial(
      v.object({
        turbo: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
