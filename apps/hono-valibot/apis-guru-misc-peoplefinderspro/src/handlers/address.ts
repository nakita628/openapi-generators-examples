import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const addressHandler = new Hono().post(
  '/address/autocomplete',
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
    v.pipe(
      v.partial(v.object({ Input: v.string() })),
      v.metadata({ examples: [{ Input: '1821 Q' }] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
