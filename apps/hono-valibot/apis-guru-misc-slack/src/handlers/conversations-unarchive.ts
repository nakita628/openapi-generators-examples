import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const conversationsUnarchiveHandler = new Hono().post(
  '/conversations.unarchive',
  sValidator('header', v.partial(v.object({ token: v.string() }))),
  sValidator(
    'form',
    v.partial(
      v.object({ channel: v.pipe(v.string(), v.description('ID of conversation to unarchive')) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
