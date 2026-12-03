import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const supportedDevicesHandler = new Hono().get(
  '/supported_devices',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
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
