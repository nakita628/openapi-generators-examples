import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { CountrySchema, NumberDetailsSchema, NumberDetailsUpdateSchema } from '../components'

export const numberHandler = new Hono()
  .post(
    '/number/buy',
    sValidator('form', Schema.toStandardSchemaV1(NumberDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/number/cancel',
    sValidator('form', Schema.toStandardSchemaV1(NumberDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/number/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: CountrySchema,
          type: Schema.optionalKey(
            Schema.Literals(['landline', 'mobile-lvn', 'landline-toll-free']),
          ),
          pattern: Schema.optionalKey(Schema.String),
          search_pattern: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          features: Schema.optionalKey(
            Schema.Literals([
              'SMS',
              'VOICE',
              'SMS,VOICE',
              'MMS',
              'SMS,MMS',
              'VOICE,MMS',
              'SMS,MMS,VOICE',
            ]),
          ),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/number/update',
    sValidator('form', Schema.toStandardSchemaV1(NumberDetailsUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
