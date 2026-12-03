import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const go2rtcHandler = new Hono()
  .get('/go2rtc/streams', (c) => { throw new Error('Not implemented') })
  .get(
    '/go2rtc/streams/:stream_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stream_name: Schema.Union([
            Schema.String,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Null),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/go2rtc/streams/:stream_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ stream_name: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          src: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/go2rtc/streams/:stream_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ stream_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/go2rtc/streams/:stream_name/bitrate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ stream_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
