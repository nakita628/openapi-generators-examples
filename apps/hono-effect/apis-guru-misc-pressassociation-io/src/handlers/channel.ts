import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const channelHandler = new Hono()
  .get(
    '/channel',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          platformId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('d3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3')),
          ),
          regionId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('afa4f624-da9b-54ce-b514-570345dbbdce')),
          ),
          aliases: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          date: Schema.String.check(Schema.isPattern(/date/)).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2018-09-15')),
          ),
          scheduleStart: Schema.String.check(Schema.isPattern(/date-time/)).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2015-05-05T00:00:00')),
          ),
          scheduleEnd: Schema.String.check(Schema.isPattern(/date-time/)).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2015-05-06T00:00:00')),
          ),
          scheduleUpdatedSince: Schema.String.check(Schema.isPattern(/date-time/)).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2015-05-05T00:00:00')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channel/:channelId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ channelId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aliases: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
