import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const contactsHandler = new Hono()
  .get(
    '/contacts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('read'),
          json: Schema.String.check(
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
            .pipe(Schema.decodeTo(Schema.Literals([0, 1])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literals(['del', 'write']),
          json: Schema.String.check(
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
            .pipe(Schema.decodeTo(Schema.Literals([0, 1])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          id: Schema.optionalKey(Schema.String),
          nick: Schema.optionalKey(Schema.String),
          empfaenger: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
