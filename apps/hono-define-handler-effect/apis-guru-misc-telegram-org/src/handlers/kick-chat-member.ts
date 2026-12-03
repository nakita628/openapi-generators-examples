import { Hono } from 'hono'
import { postKickChatMemberHandler } from '../routes'

export const kickChatMemberHandler = new Hono().post(
  '/kickChatMember',
  postKickChatMemberHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
