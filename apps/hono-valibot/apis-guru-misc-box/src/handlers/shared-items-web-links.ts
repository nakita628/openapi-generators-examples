import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sharedItemsWebLinksHandler = new Hono().get(
  '/shared_items#web_links',
  sValidator(
    'query',
    v.partial(
      v.object({
        fields: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
  ),
  sValidator('header', v.object({ 'if-none-match': v.optional(v.string()), boxapi: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
