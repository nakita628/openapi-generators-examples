import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const speakerInfoHandler = new Hono().get(
  '/speaker_info',
  sValidator(
    'query',
    z.object({
      speaker_uuid: z.string(),
      resource_format: z.enum(['base64', 'url']).default('base64').exactOptional(),
      core_version: z
        .string()
        .meta({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
