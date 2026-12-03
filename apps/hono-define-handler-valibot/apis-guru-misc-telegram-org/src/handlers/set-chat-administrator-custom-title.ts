import { Hono } from 'hono'
import { postSetChatAdministratorCustomTitleHandler } from '../routes'

export const setChatAdministratorCustomTitleHandler = new Hono().post(
  '/setChatAdministratorCustomTitle',
  postSetChatAdministratorCustomTitleHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
