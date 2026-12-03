import { Hono } from 'hono'
import { postUnbanChatMemberHandler } from '../routes'

export const unbanChatMemberHandler = new Hono().post(
  '/unbanChatMember',
  postUnbanChatMemberHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
