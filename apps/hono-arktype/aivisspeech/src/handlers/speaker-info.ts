import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const speakerInfoHandler = new Hono().get(
  '/speaker_info',
  sValidator(
    'query',
    type({
      speaker_uuid: 'string',
      'resource_format?': "'base64' | 'url'",
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
