import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { FrameAudioQuerySchema } from '../components'

export const frameSynthesisHandler = new Hono().post(
  '/frame_synthesis',
  sValidator(
    'query',
    z.object({
      speaker: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      core_version: z
        .string()
        .meta({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        })
        .exactOptional(),
    }),
  ),
  sValidator('json', FrameAudioQuerySchema),
  (c) => { throw new Error('Not implemented') },
)
