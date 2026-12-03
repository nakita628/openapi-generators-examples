import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const platformHandler = new Hono()
  .get(
    '/platform',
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
  .get(
    '/platform/:platformId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          platformId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('d3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/:platformId/region',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          platformId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('d3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3')),
          ),
        }),
      ),
    ),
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
