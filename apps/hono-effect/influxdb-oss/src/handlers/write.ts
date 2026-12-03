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
        org: Schema.String.annotate({ description: 'The organization name or ID.' }),
        orgID: Schema.optionalKey(Schema.String),
        bucket: Schema.String.annotate({ description: 'The bucket name or ID.' }),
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
              'Content coding.\nUse `gzip` for compressed data or `identity` for unmodified, uncompressed data.\n',
          }),
        'content-type': Schema.Literals(['text/plain', 'text/plain; charset=utf-8'])
          .pipe(Schema.withDecodingDefaultType(Effect.succeed('text/plain; charset=utf-8')))
          .annotate({
            description:
              '`text/plain` is the content type for line protocol. `UTF-8` is the default character set.\n',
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
          .annotate({ description: 'Error content type.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
