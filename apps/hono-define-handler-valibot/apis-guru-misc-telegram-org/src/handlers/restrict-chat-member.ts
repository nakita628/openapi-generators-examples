import { Hono } from 'hono'
import { postRestrictChatMemberHandler } from '../routes'

export const restrictChatMemberHandler = new Hono().post(
  '/restrictChatMember',
  postRestrictChatMemberHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
