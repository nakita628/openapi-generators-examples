import { Hono } from 'hono'
import { postGetChatMembersCountHandler } from '../routes'

export const getChatMembersCountHandler = new Hono().post(
  '/getChatMembersCount',
  postGetChatMembersCountHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
