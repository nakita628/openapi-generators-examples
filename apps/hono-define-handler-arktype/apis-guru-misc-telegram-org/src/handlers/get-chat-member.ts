import { Hono } from 'hono'
import { postGetChatMemberHandler } from '../routes'

export const getChatMemberHandler = new Hono().post(
  '/getChatMember',
  postGetChatMemberHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
