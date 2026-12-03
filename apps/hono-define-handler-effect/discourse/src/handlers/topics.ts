import { Hono } from 'hono'
import {
  getTopicsPrivateMessagesUsernameJsonHandler,
  getTopicsPrivateMessagesSentUsernameJsonHandler,
} from '../routes'

export const topicsHandler = new Hono()
  .get(
    '/topics/private-messages/:username.json',
    getTopicsPrivateMessagesUsernameJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/topics/private-messages-sent/:username.json',
    getTopicsPrivateMessagesSentUsernameJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
