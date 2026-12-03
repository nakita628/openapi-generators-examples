import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ConnzResponseSchema } from '../components'

export const connzHandler = new Hono().get(
  '/connz',
  describeRoute({
    summary: 'Get Connection Information',
    description: 'Get detailed information about connections',
    tags: ['Monitoring'],
    responses: {
      '200': {
        description: 'Connection information',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConnzResponseSchema)) },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        sort: Schema.Literals(['in_msgs', 'out_msgs', 'in_bytes', 'out_bytes']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('in_msgs')),
        ),
        offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        uid: Schema.optionalKey(Schema.String),
        node_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
