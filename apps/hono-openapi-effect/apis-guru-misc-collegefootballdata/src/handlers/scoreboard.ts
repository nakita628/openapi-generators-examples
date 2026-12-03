import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ScoreboardGameSchema } from '../components'

export const scoreboardHandler = new Hono().get(
  '/scoreboard',
  describeRoute({
    description: 'Get live game results',
    operationId: 'getScoreboard',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ScoreboardGameSchema))),
          },
        },
        description: 'successful operation',
      },
      '400': { description: 'error' },
    },
    summary: 'Live game results (Patreon only)',
    tags: ['games'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        classification: Schema.optionalKey(Schema.String),
        conference: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
