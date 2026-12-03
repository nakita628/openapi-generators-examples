import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const searchHandler = new Hono()
  .get(
    '/search/:source_lang',
    sValidator(
      'param',
      v.object({ source_lang: v.picklist(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']) }),
    ),
    sValidator(
      'query',
      v.object({
        q: v.optional(v.string(), 'eye'),
        prefix: v.optional(v.union([v.literal('false'), v.literal('true')]), 'false'),
        regions: v.optional(v.string()),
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
    '/search/:source_search_language/translations=:target_search_language',
    sValidator(
      'param',
      v.object({
        source_search_language: v.picklist([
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
        target_search_language: v.picklist(['es', 'nso', 'zu', 'ms', 'id', 'tn', 'ro', 'de', 'pt']),
      }),
    ),
    sValidator(
      'query',
      v.object({
        q: v.optional(v.string(), 'eye'),
        prefix: v.optional(v.union([v.literal('false'), v.literal('true')]), 'false'),
        regions: v.optional(v.string()),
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
