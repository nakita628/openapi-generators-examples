import { Hono } from 'hono'
import { postAiAlphaSearchMessagesHandler } from '../routes'

export const aiAlphaSearchMessagesHandler = new Hono().post(
  '/ai.alpha.search.messages',
  postAiAlphaSearchMessagesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
