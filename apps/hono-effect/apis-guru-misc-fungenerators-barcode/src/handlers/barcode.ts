import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const barcodeHandler = new Hono()
  .post(
    '/barcode/decode',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          barimage: Schema.instanceOf(File).annotate({
            description: 'Barcode image to decode and get the content value',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/barcode/decode/types', (c) => { throw new Error('Not implemented') })
  .get(
    '/barcode/encode',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.String,
          barcodeformat: Schema.optionalKey(Schema.String),
          outputformat: Schema.optionalKey(Schema.String),
          widthfactor: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          totalheight: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/barcode/encode/types', (c) => { throw new Error('Not implemented') })
