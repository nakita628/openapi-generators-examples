import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const smsHandler = new Hono().post(
  '/sms',
  describeRoute({
    operationId: 'Sms',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  balance: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ),
                  ),
                  debug: Schema.optionalKey(Schema.String),
                  messages: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        encoding: Schema.optionalKey(Schema.String),
                        error: Schema.optionalKey(Schema.String),
                        error_text: Schema.optionalKey(Schema.String),
                        id: Schema.optionalKey(Schema.String),
                        messages: Schema.optionalKey(Schema.Array(Schema.String)),
                        parts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        price: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        recipient: Schema.optionalKey(Schema.String),
                        sender: Schema.optionalKey(Schema.String),
                        success: Schema.optionalKey(Schema.Boolean),
                        text: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  sms_type: Schema.optionalKey(Schema.Literals(['economy', 'direct'])),
                  success: Schema.optionalKey(Schema.String),
                  total_price: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ),
                  ),
                }),
              ),
            ),
          },
          'text/plain': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  balance: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ),
                  ),
                  debug: Schema.optionalKey(Schema.String),
                  messages: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        encoding: Schema.optionalKey(Schema.String),
                        error: Schema.optionalKey(Schema.String),
                        error_text: Schema.optionalKey(Schema.String),
                        id: Schema.optionalKey(Schema.String),
                        messages: Schema.optionalKey(Schema.Array(Schema.String)),
                        parts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        price: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        recipient: Schema.optionalKey(Schema.String),
                        sender: Schema.optionalKey(Schema.String),
                        success: Schema.optionalKey(Schema.Boolean),
                        text: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  sms_type: Schema.optionalKey(Schema.Literals(['economy', 'direct'])),
                  success: Schema.optionalKey(Schema.String),
                  total_price: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    tags: ['sms'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        text: Schema.String,
        to: Schema.String,
        from: Schema.optionalKey(Schema.String),
        foreign_id: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^[A-Z|a-z|0-9|.|\-|_|@]+/)),
        ),
        label: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^[A-Z|a-z|0-9|.|\-|_|@]+/)),
        ),
        udh: Schema.optionalKey(Schema.String),
        delay: Schema.optionalKey(Schema.String),
        debug: Schema.String.check(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 0])))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        no_reload: Schema.String.check(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 0])))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        unicode: Schema.String.check(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 0])))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        flash: Schema.String.check(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 0])))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        utf8: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([1, 0])))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        details: Schema.String.check(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 0])))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        return_msg_id: Schema.String.check(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 0])))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        json: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([1, 0])))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        performance_tracking: Schema.String.check(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 0])))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
