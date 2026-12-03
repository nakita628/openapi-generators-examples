import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { LivePlayByPlaySchema } from '../components'

export const liveHandler = new Hono().get(
  '/live/plays',
  describeRoute({
    description: 'Get live metrics and PBP',
    operationId: 'getLivePlays',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(LivePlayByPlaySchema)) },
        },
        description: 'successful operation',
      },
    },
    summary: 'Live metrics and PBP (Patreon only)',
    tags: ['plays'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
