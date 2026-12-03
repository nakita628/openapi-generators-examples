import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const languagesHandler = new Hono().get(
  '/languages',
  sValidator(
    'query',
    type({
      'sourceLanguage?':
        "'es' | 'en' | 'lv' | 'nso' | 'zu' | 'ms' | 'id' | 'tn' | 'ur' | 'hi' | 'sw' | 'ro' | 'de' | 'pt' | 'ta' | 'gu'",
      'targetLanguage?':
        "'es' | 'en' | 'lv' | 'nso' | 'zu' | 'ms' | 'id' | 'tn' | 'ur' | 'hi' | 'sw' | 'ro'",
    }),
  ),
  sValidator('header', type({ app_id: 'string', app_key: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
