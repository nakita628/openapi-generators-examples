import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminEmojiRemoveHandler = new Hono().post(
  '/admin.emoji.remove',
  sValidator(
    'form',
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the emoji to be removed. Colons (`:myemoji:`) around the value are not required, although they may be included.',
        ),
      ),
      token: v.pipe(
        v.string(),
        v.description('Authentication token. Requires scope: `admin.teams:write`'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
