import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { DeviceServerSchema } from '../components'

export const deviceServerHandler = new Hono()
  .get(
    '/device-server',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device-server',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeviceServerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/device-server/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
