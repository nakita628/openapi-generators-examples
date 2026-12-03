import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const staticHandler = new Hono()
  .get(
    '/static/web-videos/:filename',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/static/web-videos/private/:filename',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ videoFileToken: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/static/streaming-playlists/hls/:filename',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/static/streaming-playlists/hls/private/:filename',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          videoFileToken: Schema.optionalKey(Schema.String),
          reinjectVideoFileToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
