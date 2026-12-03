import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const morphableTargetsHandler = new Hono().post(
  '/morphable_targets',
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
  sValidator('json', v.array(v.pipe(v.number(), v.integer()))),
  (c) => { throw new Error('Not implemented') },
)
