import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const messagesHandler = new Hono()
  .get(
    '/messages',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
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
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-query-id': Schema.optionalKey(Schema.String),
          'x-cursor': Schema.optionalKey(Schema.String),
          authorization: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('Bearer <<YOUR_API_KEY_HERE>>')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/download',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('Bearer <<YOUR_API_KEY_HERE>>')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/download/:download_uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ download_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('Bearer <<YOUR_API_KEY_HERE>>')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/:msg_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ msg_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('Bearer <<YOUR_API_KEY_HERE>>')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
