import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const languagesHandler = new Hono().get(
  '/languages',
  sValidator(
    'query',
    z.object({
      sourceLanguage: z
        .enum([
          'es',
          'en',
          'lv',
          'nso',
          'zu',
          'ms',
          'id',
          'tn',
          'ur',
          'hi',
          'sw',
          'ro',
          'de',
          'pt',
          'ta',
          'gu',
        ])
        .exactOptional(),
      targetLanguage: z
        .enum(['es', 'en', 'lv', 'nso', 'zu', 'ms', 'id', 'tn', 'ur', 'hi', 'sw', 'ro'])
        .exactOptional(),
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
