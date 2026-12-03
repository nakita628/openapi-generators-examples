import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminEmojiRenameHandler = new Hono().post(
  '/admin.emoji.rename',
  sValidator(
    'form',
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the emoji to be renamed. Colons (`:myemoji:`) around the value are not required, although they may be included.',
        ),
      ),
      new_name: v.pipe(v.string(), v.description('The new name of the emoji.')),
      token: v.pipe(
        v.string(),
        v.description('Authentication token. Requires scope: `admin.teams:write`'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
