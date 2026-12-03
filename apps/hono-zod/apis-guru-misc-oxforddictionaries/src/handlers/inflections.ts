import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const inflectionsHandler = new Hono().get(
  '/inflections/:source_lang/:word_id/:filters',
  sValidator(
    'param',
    z.object({
      source_lang: z.enum(['en', 'es', 'hi', 'nso', 'tn', 'zu', 'de', 'pt']),
      filters: z.string().default('grammaticalFeatures=singular,past;lexicalCategory=noun'),
      word_id: z.string().default('swimming'),
    }),
  ),
  sValidator(
    'header',
    z.object({
      app_id: z.string().default('5037d509'),
      app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
