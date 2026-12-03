import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const getChartHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      chart: Schema.optionalKey(Schema.String),
      width: Schema.optionalKey(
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
      height: Schema.optionalKey(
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
      format: Schema.optionalKey(Schema.String),
      backgroundColor: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postChartHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      backgroundColor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The background color of the chart.' }),
      ),
      chart: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: 'The chart configuration in JSON format.' }),
      ),
      format: Schema.optionalKey(
        Schema.String.annotate({
          description: "The output format of the chart, e.g., 'png', 'jpg', 'svg', or 'webp'.",
        }),
      ),
      height: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The height of the chart in pixels.',
        }),
      ),
      width: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The width of the chart in pixels.',
        }),
      ),
    }),
  ),
})

export const getQrHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      text: Schema.optionalKey(Schema.String),
      width: Schema.optionalKey(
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
      height: Schema.optionalKey(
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
      format: Schema.optionalKey(Schema.String),
      margin: Schema.optionalKey(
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

export const postQrHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.optionalKey(
        Schema.String.annotate({
          description: "The output format of the QR code, e.g., 'png' or 'svg'.",
        }),
      ),
      height: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The height of the QR code in pixels.',
        }),
      ),
      margin: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The margin around the QR code in pixels.',
        }),
      ),
      text: Schema.optionalKey(
        Schema.String.annotate({ description: 'The text to be encoded in the QR code.' }),
      ),
      width: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The width of the QR code in pixels.',
        }),
      ),
    }),
  ),
})
