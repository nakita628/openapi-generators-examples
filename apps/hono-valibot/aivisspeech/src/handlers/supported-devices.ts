import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const supportedDevicesHandler = new Hono().get(
  '/supported_devices',
  sValidator(
    'query',
    v.partial(
      v.object({
        core_version: v.pipe(
          v.string(),
          v.description(
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
