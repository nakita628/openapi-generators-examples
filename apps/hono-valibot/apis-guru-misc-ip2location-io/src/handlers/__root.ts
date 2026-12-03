import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const rootHandler = new Hono().get(
  '/',
  sValidator(
    'query',
    v.object({
      key: v.string(),
      ip: v.pipe(v.string(), v.metadata({ examples: ['8.8.8.8'] })),
      format: v.optional(v.picklist(['json', 'xml'])),
      lang: v.optional(
        v.picklist([
          'ar',
          'cs',
          'da',
          'de',
          'en',
          'es',
          'et',
          'fi',
          'fr',
          'ga',
          'it',
          'ja',
          'ko',
          'ms',
          'nl',
          'pt',
          'ru',
          'sv',
          'tr',
          'vi',
          'zh-cn',
          'zh-tw',
        ]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
