import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const chatGetPermalinkHandler = new Hono().get(
  '/chat.getPermalink',
  tbValidator(
    'query',
    Type.Object({ token: Type.String(), channel: Type.String(), message_ts: Type.String() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
