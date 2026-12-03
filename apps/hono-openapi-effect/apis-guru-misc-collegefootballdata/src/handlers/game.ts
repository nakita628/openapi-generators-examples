import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { BoxScoreSchema } from '../components'

export const gameHandler = new Hono().get(
  '/game/box/advanced',
  describeRoute({
    description: 'Get advanced box score data',
    operationId: 'getAdvancedBoxScore',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(BoxScoreSchema)) },
        },
        description: 'successful operation',
      },
    },
    summary: 'Advanced box scores',
    tags: ['games'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        gameId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
