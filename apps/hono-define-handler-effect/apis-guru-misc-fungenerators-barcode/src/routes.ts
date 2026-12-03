import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const XFungeneratorsApiSecretSecurityScheme = {
  in: 'header',
  name: 'X-Fungenerators-Api-Secret',
  type: 'apiKey',
}

export const postBarcodeDecodeHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      barimage: Schema.instanceOf(File).annotate({
        description: 'Barcode image to decode and get the content value',
      }),
    }),
  ),
})

export const getBarcodeDecodeTypesHandler = defineHandler({})

export const getBarcodeEncodeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
})

export const getBarcodeEncodeTypesHandler = defineHandler({})
