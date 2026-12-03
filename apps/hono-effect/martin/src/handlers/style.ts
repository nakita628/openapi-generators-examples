import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { StaticStyleOverlaySchema } from '../components'

export const styleHandler = new Hono()
  .get(
    '/style/:style_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ style_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/style/:style_id/:z/:x/:y.:format',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          style_id: Schema.String,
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
          format: Schema.Literals(['png', 'jpg', 'webp']).annotate({
            description: 'Image format requested in the URL.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/style/:style_id/static/:camera/:size.:format',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          style_id: Schema.String,
          camera: Schema.String,
          size: Schema.String,
          format: Schema.Literals(['png', 'jpg', 'webp']).annotate({
            description: 'Image format requested in the URL.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/style/:style_id/static/:camera/:size.:format',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          style_id: Schema.String,
          camera: Schema.String,
          size: Schema.String,
          format: Schema.Literals(['png', 'jpg', 'webp']).annotate({
            description: 'Image format requested in the URL.',
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StaticStyleOverlaySchema)),
    (c) => { throw new Error('Not implemented') },
  )
