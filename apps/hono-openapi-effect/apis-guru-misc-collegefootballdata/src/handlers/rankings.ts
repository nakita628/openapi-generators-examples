import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { RankingWeekSchema } from '../components'

export const rankingsHandler = new Hono().get(
  '/rankings',
  describeRoute({
    description: 'Poll rankings',
    operationId: 'getRankings',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(RankingWeekSchema))),
          },
        },
        description: 'successful operation',
      },
      '400': { description: 'error' },
    },
    summary: 'Historical polls and rankings',
    tags: ['rankings'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1936)),
        week: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(16),
            ),
        ),
        seasonType: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('regular'))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
