import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const supportedDevicesHandler = new Hono().get(
  '/supported_devices',
  sValidator(
    'query',
    type({
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
