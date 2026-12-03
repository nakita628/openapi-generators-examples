import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const morphableTargetsHandler = new Hono().post(
  '/morphable_targets',
  sValidator(
    'query',
    type({
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    }),
  ),
  sValidator('json', type('number.integer[]')),
  (c) => { throw new Error('Not implemented') },
)
