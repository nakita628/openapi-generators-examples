import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const catalogueHandler = new Hono()
  .get('/catalogue', (c) => { throw new Error('Not implemented') })
  .get(
    '/catalogue/:catalogueId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ catalogueId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogue/:catalogueId/asset',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ catalogueId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          title: Schema.optionalKey(Schema.String),
          start: Schema.String.check(Schema.isPattern(/date-time/)).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2015-05-05T00:00:00')),
          ),
          end: Schema.String.check(Schema.isPattern(/date-time/)).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2015-05-06T00:00:00')),
          ),
          updatedAfter: Schema.String.check(Schema.isPattern(/date-time/)).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2015-05-06T00:00:00')),
          ),
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(500))),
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
  .get(
    '/catalogue/:catalogueId/asset/:assetId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ catalogueId: Schema.String, assetId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
