import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const speakerInfoHandler = new Hono().get(
  '/speaker_info',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        speaker_uuid: Schema.String,
        resource_format: Schema.Literals(['base64', 'url']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('base64')),
        ),
        core_version: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
