import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const wordlistHandler = new Hono()
  .get(
    '/wordlist/:source_lang/:filters_advanced',
    sValidator(
      'param',
      z.object({
        source_lang: z.enum(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']),
        filters_advanced: z.string().default('lexicalCategory=Noun;domains=sport'),
      }),
    ),
    sValidator(
      'query',
      z.object({
        exclude: z.string().exactOptional(),
        exclude_senses: z.string().exactOptional(),
        exclude_prime_senses: z.string().exactOptional(),
        word_length: z.string().default('>5,<10').exactOptional(),
        prefix: z.string().default('goal').exactOptional(),
        exact: z
          .union([z.literal('false'), z.literal('true')])
          .default('false')
          .exactOptional(),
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
    '/wordlist/:source_lang/:filters_basic',
    sValidator(
      'param',
      z.object({
        source_lang: z.enum(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']),
        filters_basic: z.string().default('registers=Rare;domains=Art'),
      }),
    ),
    sValidator(
      'query',
      z.object({ limit: z.string().exactOptional(), offset: z.string().exactOptional() }),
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
