import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const phoneHandler = new Hono().post(
  '/phone/enrich',
  sValidator(
    'header',
    v.partial(
      v.object({
        'galaxy-ap-name': v.string(),
        'galaxy-ap-password': v.string(),
        'galaxy-search-type': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.pipe(v.partial(v.object({ Phone: v.string() })), v.metadata({ examples: [{ Phone: '' }] })),
  ),
  (c) => { throw new Error('Not implemented') },
)
