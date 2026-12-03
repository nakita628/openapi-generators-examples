import { Hono } from 'hono'
import { postGetChatAdministratorsHandler } from '../routes'

export const getChatAdministratorsHandler = new Hono().post(
  '/getChatAdministrators',
  postGetChatAdministratorsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
