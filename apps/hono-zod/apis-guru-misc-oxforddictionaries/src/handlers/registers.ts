import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const registersHandler = new Hono()
  .get(
    '/registers/:source_language',
    sValidator(
      'param',
      z.object({
        source_language: z.enum([
          'en',
          'es',
          'hi',
          'id',
          'lv',
          'ms',
          'sw',
          'ur',
          'de',
          'pt',
          'ta',
          'gu',
        ]),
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
    '/registers/:source_register_language/:target_register_language',
    sValidator(
      'param',
      z.object({
        source_register_language: z.enum(['en', 'es', 'ms', 'id', 'ur', 'de', 'pt']),
        target_register_language: z.enum([
          'es',
          'en',
          'nso',
          'zu',
          'ms',
          'id',
          'tn',
          'ro',
          'de',
          'pt',
        ]),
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
