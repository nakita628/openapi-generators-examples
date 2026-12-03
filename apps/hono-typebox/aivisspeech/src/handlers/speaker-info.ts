import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const speakerInfoHandler = new Hono().get(
  '/speaker_info',
  tbValidator(
    'query',
    Type.Object({
      speaker_uuid: Type.String(),
      resource_format: Type.Optional(
        Type.Union([Type.Literal('base64'), Type.Literal('url')], { default: 'base64' }),
      ),
      core_version: Type.Optional(
        Type.String({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
