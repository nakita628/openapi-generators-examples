import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { FrameAudioQuerySchema } from '../components'

export const frameSynthesisHandler = new Hono().post(
  '/frame_synthesis',
  sValidator(
    'query',
    v.object({
      speaker: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  sValidator('json', FrameAudioQuerySchema),
  (c) => { throw new Error('Not implemented') },
)
