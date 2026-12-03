import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const searchHandler = new Hono()
  .get(
    '/search/:source_lang',
    sValidator(
      'param',
      z.object({ source_lang: z.enum(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']) }),
    ),
    sValidator(
      'query',
      z.object({
        q: z.string().default('eye').exactOptional(),
        prefix: z
          .union([z.literal('false'), z.literal('true')])
          .default('false')
          .exactOptional(),
        regions: z.string().exactOptional(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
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
  .get(
    '/search/:source_search_language/translations=:target_search_language',
    sValidator(
      'param',
      z.object({
        source_search_language: z.enum([
          'en',
          'es',
          'nso',
          'zu',
          'ms',
          'id',
          'tn',
          'ur',
          'de',
          'pt',
        ]),
        target_search_language: z.enum(['es', 'nso', 'zu', 'ms', 'id', 'tn', 'ro', 'de', 'pt']),
      }),
    ),
    sValidator(
      'query',
      z.object({
        q: z.string().default('eye').exactOptional(),
        prefix: z
          .union([z.literal('false'), z.literal('true')])
          .default('false')
          .exactOptional(),
        regions: z.string().exactOptional(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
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
