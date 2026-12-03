import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const conversationsRenameHandler = new Hono().post(
  '/conversations.rename',
  sValidator('header', v.partial(v.object({ token: v.string() }))),
  sValidator(
    'form',
    v.partial(
      v.object({
        channel: v.pipe(v.string(), v.description('ID of conversation to rename')),
        name: v.pipe(v.string(), v.description('New name for conversation.')),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
