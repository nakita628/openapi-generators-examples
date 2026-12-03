import { Hono } from 'hono'
import { postSetChatTitleHandler } from '../routes'

export const setChatTitleHandler = new Hono().post(
  '/setChatTitle',
  postSetChatTitleHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
