import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const docsHandler = new Hono().get(
  '/docs/schema/',
  sValidator(
    'query',
    z.object({
      format: z.enum(['json', 'yaml']).exactOptional(),
      lang: z
        .enum(['de', 'en', 'es', 'et', 'fi', 'fr', 'it', 'lt', 'lv', 'pl', 'ru', 'sv'])
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
