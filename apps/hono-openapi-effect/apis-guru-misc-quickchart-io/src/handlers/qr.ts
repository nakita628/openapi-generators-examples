import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const qrHandler = new Hono()
  .get(
    '/qr',
    describeRoute({
      description: 'Generate a QR code based on the provided parameters.',
      responses: {
        '200': {
          content: {
            'image/png': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
            'image/svg+xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'A generated QR code image.',
        },
      },
      summary: 'Generate a QR code (GET)',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/qr',
    describeRoute({
      description: 'Generate a QR code based on the provided configuration in the request body.',
      responses: {
        '200': {
          content: {
            'image/png': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
            'image/svg+xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'A generated QR code image.',
        },
      },
      summary: 'Generate a QR code (POST)',
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
