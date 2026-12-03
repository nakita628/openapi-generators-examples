import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { BodySingFrameF0SingFrameF0PostSchema } from '../components'

export const singFrameF0Handler = new Hono().post(
  '/sing_frame_f0',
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
  sValidator('json', BodySingFrameF0SingFrameF0PostSchema),
  (c) => { throw new Error('Not implemented') },
)
