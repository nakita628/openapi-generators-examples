import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const speakerInfoHandler = new Hono().get(
  '/speaker_info',
  sValidator(
    'query',
    v.object({
      speaker_uuid: v.string(),
      resource_format: v.optional(v.picklist(['base64', 'url']), 'base64'),
      core_version: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
