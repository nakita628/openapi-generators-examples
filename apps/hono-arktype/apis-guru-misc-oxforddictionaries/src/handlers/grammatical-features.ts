import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const grammaticalFeaturesHandler = new Hono().get(
  '/grammaticalFeatures/:source_language',
  sValidator(
    'param',
    type({
      source_language:
        "'en' | 'es' | 'lv' | 'nso' | 'zu' | 'ms' | 'tn' | 'ur' | 'hi' | 'sw' | 'de' | 'pt' | 'ta' | 'gu'",
    }),
  ),
  sValidator('header', type({ app_id: 'string', app_key: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
