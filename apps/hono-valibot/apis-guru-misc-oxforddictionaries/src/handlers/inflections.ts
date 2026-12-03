import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const inflectionsHandler = new Hono().get(
  '/inflections/:source_lang/:word_id/:filters',
  sValidator(
    'param',
    v.object({
      source_lang: v.picklist(['en', 'es', 'hi', 'nso', 'tn', 'zu', 'de', 'pt']),
      filters: v.optional(v.string(), 'grammaticalFeatures=singular,past;lexicalCategory=noun'),
      word_id: v.optional(v.string(), 'swimming'),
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
