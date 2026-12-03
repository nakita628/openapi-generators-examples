import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const avatarHandler = new Hono().get(
  '/avatar/contact/:contactId',
  sValidator('param', v.object({ contactId: v.string() })),
  sValidator(
    'query',
    v.partial(
      v.object({
        rc_uid: v.string(),
        rc_token: v.string(),
        format: v.pipe(v.string(), v.metadata({ examples: ['png'] })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
