import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { BodySingFrameVolumeSingFrameVolumePostSchema } from '../components'

export const singFrameVolumeHandler = new Hono().post(
  '/sing_frame_volume',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        speaker: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        core_version: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          }),
        ),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(BodySingFrameVolumeSingFrameVolumePostSchema)),
  (c) => { throw new Error('Not implemented') },
)
