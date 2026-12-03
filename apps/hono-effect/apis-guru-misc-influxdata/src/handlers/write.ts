import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { WritePrecisionSchema } from '../components'

export const writeHandler = new Hono().post(
  '/write',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        org: Schema.String.annotate({
          description: 'All points within batch are written to this organization.',
        }),
        orgID: Schema.optionalKey(Schema.String),
        bucket: Schema.String.annotate({
          description: 'All points within batch are written to this bucket.',
        }),
        precision: Schema.optionalKey(WritePrecisionSchema),
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'zap-trace-span': Schema.optionalKey(Schema.String),
        'content-encoding': Schema.Literals(['gzip', 'identity'])
          .pipe(Schema.withDecodingDefaultType(Effect.succeed('identity')))
          .annotate({
            description:
              'Specifies that the line protocol in the body is encoded with gzip or not encoded with identity.',
          }),
        'content-type': Schema.Literals([
          'text/plain',
          'text/plain; charset=utf-8',
          'application/vnd.influx.arrow',
        ])
          .pipe(Schema.withDecodingDefaultType(Effect.succeed('text/plain; charset=utf-8')))
          .annotate({
            description:
              'Text/plain specifies the text line protocol; charset is assumed to be utf-8.',
          }),
        'content-length': Schema.optionalKey(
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
            .check(Schema.isInt())
            .annotate({ description: 'The length in decimal number of octets.' }),
        ),
        accept: Schema.Literal('application/json')
          .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
          .annotate({ description: 'The return format for errors.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
