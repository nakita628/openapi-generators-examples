import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const emailHandler = new Hono().post(
  '/email/enrich',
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
    v.pipe(v.partial(v.object({ Email: v.string() })), v.metadata({ examples: [{ Email: '' }] })),
  ),
  (c) => { throw new Error('Not implemented') },
)
