import { Hono } from 'hono'
import { postLeaveChatHandler } from '../routes'

export const leaveChatHandler = new Hono().post(
  '/leaveChat',
  postLeaveChatHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
