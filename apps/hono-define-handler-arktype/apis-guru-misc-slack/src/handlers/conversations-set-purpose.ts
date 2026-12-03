import { Hono } from 'hono'
import { postConversationsSetPurposeHandler } from '../routes'

export const conversationsSetPurposeHandler = new Hono().post(
  '/conversations.setPurpose',
  postConversationsSetPurposeHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
