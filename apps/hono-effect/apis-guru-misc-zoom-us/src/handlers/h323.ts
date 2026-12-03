import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const h323Handler = new Hono()
  .get(
    '/h323/devices',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          page_number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          next_page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/h323/devices',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encryption: Schema.Literals(['auto', 'yes', 'no']).annotate({
            description: 'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
          }),
          ip: Schema.String.annotate({ description: 'Device IP.' }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'Device name.' }),
          protocol: Schema.Literals(['H.323', 'SIP']).annotate({
            description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
          }),
        }).annotate({ description: 'The H.323/SIP device object.' }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encryption: Schema.Literals(['auto', 'yes', 'no']).annotate({
            description: 'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
          }),
          ip: Schema.String.annotate({ description: 'Device IP.' }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'Device name.' }),
          protocol: Schema.Literals(['H.323', 'SIP']).annotate({
            description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
          }),
        }).annotate({ description: 'The H.323/SIP device object.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/h323/devices/:deviceId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/h323/devices/:deviceId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encryption: Schema.Literals(['auto', 'yes', 'no']).annotate({
            description: 'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
          }),
          ip: Schema.String.annotate({ description: 'Device IP.' }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'Device name.' }),
          protocol: Schema.Literals(['H.323', 'SIP']).annotate({
            description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
          }),
        }).annotate({ description: 'The H.323/SIP device object.' }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encryption: Schema.Literals(['auto', 'yes', 'no']).annotate({
            description: 'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
          }),
          ip: Schema.String.annotate({ description: 'Device IP.' }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'Device name.' }),
          protocol: Schema.Literals(['H.323', 'SIP']).annotate({
            description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
          }),
        }).annotate({ description: 'The H.323/SIP device object.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
