import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const docsHandler = new Hono().get(
  '/docs/schema/',
  sValidator(
    'query',
    v.partial(
      v.object({
        format: v.picklist(['json', 'yaml']),
        lang: v.picklist(['de', 'en', 'es', 'et', 'fi', 'fr', 'it', 'lt', 'lv', 'pl', 'ru', 'sv']),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
