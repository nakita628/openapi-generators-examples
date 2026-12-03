import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const smsHandler = new Hono().post(
  '/sms',
  sValidator(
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
