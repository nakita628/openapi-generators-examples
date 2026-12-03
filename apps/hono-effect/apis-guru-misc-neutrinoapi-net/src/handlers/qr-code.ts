import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const qrCodeHandler = new Hono().post(
  '/qr-code',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'bg-color': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('#ffffff')),
        ).annotate({ description: 'The QR code background color' }),
        content: Schema.String.annotate({
          description: 'The content to encode into the QR code (e.g. a URL or a phone number)',
        }),
        'fg-color': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('#000000')),
        ).annotate({ description: 'The QR code foreground color' }),
        height: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(256)))
          .annotate({ description: 'The height of the QR code (in px)' }),
        width: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(256)))
          .annotate({ description: 'The width of the QR code (in px)' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
