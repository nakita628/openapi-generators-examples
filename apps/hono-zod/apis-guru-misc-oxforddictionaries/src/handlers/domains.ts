import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const domainsHandler = new Hono()
  .get(
    '/domains/:source_domains_language/:target_domains_language',
    sValidator(
      'param',
      z.object({
        source_domains_language: z.enum(['en', 'es', 'nso', 'zu', 'ur', 'de', 'pt']),
        target_domains_language: z.enum(['es', 'nso', 'zu', 'ms', 'id', 'tn', 'ro', 'de', 'pt']),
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
    '/domains/:source_language',
    sValidator(
      'param',
      z.object({
        source_language: z.enum([
          'en',
          'es',
          'nso',
          'zu',
          'hi',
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
