import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { BodySingFrameVolumeSingFrameVolumePostSchema } from '../components'

export const singFrameVolumeHandler = new Hono().post(
  '/sing_frame_volume',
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
  sValidator('json', BodySingFrameVolumeSingFrameVolumePostSchema),
  (c) => { throw new Error('Not implemented') },
)
