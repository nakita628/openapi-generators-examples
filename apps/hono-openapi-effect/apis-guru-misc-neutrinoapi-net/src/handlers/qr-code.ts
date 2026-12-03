import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { APIErrorSchema } from '../components'

export const qrCodeHandler = new Hono().post(
  '/qr-code',
  describeRoute({
    deprecated: false,
    description: 'Generate a QR code as a PNG image',
    operationId: 'QRCode',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.instanceOf(File).pipe(Schema.withDecodingDefault(Effect.succeed(''))),
              ),
            ),
          },
        },
        description: '',
        headers: {},
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
        description: 'Your API request has been rejected. Check error code for details',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
        description: 'You have failed to authenticate',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
        description: 'We messed up, sorry! Your request has caused a fatal exception',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
        description: 'We messed up, sorry! Your request has caused an error',
      },
    },
    summary: 'QR Code',
    tags: ['Imaging'],
  }),
  validator(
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
