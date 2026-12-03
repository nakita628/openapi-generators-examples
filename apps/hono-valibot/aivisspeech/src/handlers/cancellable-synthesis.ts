import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AudioQuerySchema } from '../components'

export const cancellableSynthesisHandler = new Hono().post(
  '/cancellable_synthesis',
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
      enable_interrogative_upspeak: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        v.description(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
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
  sValidator('json', AudioQuerySchema),
  (c) => { throw new Error('Not implemented') },
)
