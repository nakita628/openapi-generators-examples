import { Hono } from 'hono'
import { postChatPostEphemeralHandler } from '../routes'

export const chatPostEphemeralHandler = new Hono().post(
  '/chat.postEphemeral',
  postChatPostEphemeralHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
