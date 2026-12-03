import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const sourceIdsHandler = new Hono()
  .get(
    '/:source_ids',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ source_ids: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:source_ids/:z/:x/:y',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_ids: Schema.String,
          z: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
          x: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
          y: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
