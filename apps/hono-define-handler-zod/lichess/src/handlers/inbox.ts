import { Hono } from 'hono'
import { postInboxUsernameHandler } from '../routes'

export const inboxHandler = new Hono().post(
  '/inbox/:username',
  postInboxUsernameHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
)
