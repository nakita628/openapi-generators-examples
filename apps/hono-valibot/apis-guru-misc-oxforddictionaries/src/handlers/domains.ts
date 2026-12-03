import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const domainsHandler = new Hono()
  .get(
    '/domains/:source_domains_language/:target_domains_language',
    sValidator(
      'param',
      v.object({
        source_domains_language: v.picklist(['en', 'es', 'nso', 'zu', 'ur', 'de', 'pt']),
        target_domains_language: v.picklist([
          'es',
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
      v.object({
        app_id: v.optional(v.string(), '5037d509'),
        app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:source_language',
    sValidator(
      'param',
      v.object({
        source_language: v.picklist([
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
      v.object({
        app_id: v.optional(v.string(), '5037d509'),
        app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
