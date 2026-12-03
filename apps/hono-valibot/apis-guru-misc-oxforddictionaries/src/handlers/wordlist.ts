import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const wordlistHandler = new Hono()
  .get(
    '/wordlist/:source_lang/:filters_advanced',
    sValidator(
      'param',
      v.object({
        source_lang: v.picklist(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']),
        filters_advanced: v.optional(v.string(), 'lexicalCategory=Noun;domains=sport'),
      }),
    ),
    sValidator(
      'query',
      v.object({
        exclude: v.optional(v.string()),
        exclude_senses: v.optional(v.string()),
        exclude_prime_senses: v.optional(v.string()),
        word_length: v.optional(v.string(), '>5,<10'),
        prefix: v.optional(v.string(), 'goal'),
        exact: v.optional(v.union([v.literal('false'), v.literal('true')]), 'false'),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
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
    '/wordlist/:source_lang/:filters_basic',
    sValidator(
      'param',
      v.object({
        source_lang: v.picklist(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']),
        filters_basic: v.optional(v.string(), 'registers=Rare;domains=Art'),
      }),
    ),
    sValidator('query', v.partial(v.object({ limit: v.string(), offset: v.string() }))),
    sValidator(
      'header',
      v.object({
        app_id: v.optional(v.string(), '5037d509'),
        app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
