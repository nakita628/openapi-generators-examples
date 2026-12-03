import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const fedHandler = new Hono()
  .get(
    '/fed/v1/funding-conditions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(Schema.String),
          'date.gt': Schema.optionalKey(Schema.String),
          'date.gte': Schema.optionalKey(Schema.String),
          'date.lt': Schema.optionalKey(Schema.String),
          'date.lte': Schema.optionalKey(Schema.String),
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
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('date.asc'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fed/v1/inflation',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(Schema.String),
          'date.any_of': Schema.optionalKey(Schema.String),
          'date.gt': Schema.optionalKey(Schema.String),
          'date.gte': Schema.optionalKey(Schema.String),
          'date.lt': Schema.optionalKey(Schema.String),
          'date.lte': Schema.optionalKey(Schema.String),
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
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('date.asc'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fed/v1/inflation-expectations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(Schema.String),
          'date.any_of': Schema.optionalKey(Schema.String),
          'date.gt': Schema.optionalKey(Schema.String),
          'date.gte': Schema.optionalKey(Schema.String),
          'date.lt': Schema.optionalKey(Schema.String),
          'date.lte': Schema.optionalKey(Schema.String),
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
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('date.asc'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fed/v1/labor-market',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(Schema.String),
          'date.any_of': Schema.optionalKey(Schema.String),
          'date.gt': Schema.optionalKey(Schema.String),
          'date.gte': Schema.optionalKey(Schema.String),
          'date.lt': Schema.optionalKey(Schema.String),
          'date.lte': Schema.optionalKey(Schema.String),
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
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('date.asc'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fed/v1/treasury-yields',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(Schema.String),
          'date.any_of': Schema.optionalKey(Schema.String),
          'date.gt': Schema.optionalKey(Schema.String),
          'date.gte': Schema.optionalKey(Schema.String),
          'date.lt': Schema.optionalKey(Schema.String),
          'date.lte': Schema.optionalKey(Schema.String),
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
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('date.asc'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
