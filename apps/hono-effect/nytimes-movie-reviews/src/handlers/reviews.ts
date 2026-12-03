import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const reviewsHandler = new Hono()
  .get(
    '/reviews/search.json',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          'critics-pick': Schema.optionalKey(Schema.Literals(['Y', 'N'])),
          reviewer: Schema.optionalKey(Schema.String),
          'publication-date': Schema.optionalKey(Schema.String),
          'opening-date': Schema.optionalKey(Schema.String),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          order: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reviews/:resource-type.json',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'resource-type': Schema.Literals(['all', 'picks']) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          order: Schema.Literals(['by-title', 'by-publication-date', 'by-opening-date']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('by-publication-date')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
