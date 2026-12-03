import { Hono } from 'hono'
import { postPromoteChatMemberHandler } from '../routes'

export const promoteChatMemberHandler = new Hono().post(
  '/promoteChatMember',
  postPromoteChatMemberHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
