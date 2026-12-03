import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const specsHandler = new Hono()
  .get(
    '/specs/car/auto-complete',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          field: Schema.Literals([
            'make',
            'model',
            'trim',
            'body_type',
            'body_subtype',
            'vehicle_type',
            'transmission',
            'drivetrain',
            'fuel_type',
            'engine',
            'engine_size',
            'engine_block',
          ]),
          input: Schema.String,
          year: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 4, {
                expected: 'a string of at least 4 characters',
              }),
            ),
          ),
          make: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          trim: Schema.optionalKey(Schema.String),
          body_type: Schema.optionalKey(Schema.String),
          body_subtype: Schema.optionalKey(Schema.String),
          vehicle_type: Schema.optionalKey(Schema.String),
          transmission: Schema.optionalKey(Schema.String),
          drivetrain: Schema.optionalKey(Schema.String),
          fuel_type: Schema.optionalKey(Schema.String),
          engine: Schema.optionalKey(Schema.String),
          engine_size: Schema.optionalKey(Schema.String),
          engine_block: Schema.optionalKey(Schema.String),
          ignore_case: Schema.String.check(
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
          facet_min_count: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/specs/car/terms',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          field: Schema.String,
          year: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 4, {
                expected: 'a string of at least 4 characters',
              }),
            ),
          ),
          make: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          trim: Schema.optionalKey(Schema.String),
          body_type: Schema.optionalKey(Schema.String),
          body_subtype: Schema.optionalKey(Schema.String),
          vehicle_type: Schema.optionalKey(Schema.String),
          transmission: Schema.optionalKey(Schema.String),
          drivetrain: Schema.optionalKey(Schema.String),
          fuel_type: Schema.optionalKey(Schema.String),
          engine: Schema.optionalKey(Schema.String),
          engine_size: Schema.optionalKey(Schema.String),
          engine_block: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
