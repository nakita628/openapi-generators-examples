import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const apiHandler = new Hono()
  .get(
    '/api/v1/chapters',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.String,
          language: Schema.optionalKey(Schema.Literal('hi')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chapters/:chapter_number',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapter_number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.String,
          language: Schema.optionalKey(Schema.Literal('hi')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chapters/:chapter_number/verses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapter_number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.String,
          language: Schema.optionalKey(Schema.Literal('hi')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chapters/:chapter_number/verses/:verse_number',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapter_number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          verse_number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.String,
          language: Schema.optionalKey(Schema.Literal('hi')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/verses',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.String,
          language: Schema.optionalKey(Schema.Literal('hi')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
