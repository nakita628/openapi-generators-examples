import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const grammaticalFeaturesHandler = new Hono().get(
  '/grammaticalFeatures/:source_language',
  sValidator(
    'param',
    v.object({
      source_language: v.picklist([
        'en',
        'es',
        'lv',
        'nso',
        'zu',
        'ms',
        'tn',
        'ur',
        'hi',
        'sw',
        'de',
        'pt',
        'ta',
        'gu',
      ]),
    }),
  ),
  sValidator(
    'header',
    v.object({
      app_id: v.optional(v.string(), '5037d509'),
      app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
