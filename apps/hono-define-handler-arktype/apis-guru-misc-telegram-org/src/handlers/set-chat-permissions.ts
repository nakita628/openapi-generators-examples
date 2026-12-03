import { Hono } from 'hono'
import { postSetChatPermissionsHandler } from '../routes'

export const setChatPermissionsHandler = new Hono().post(
  '/setChatPermissions',
  postSetChatPermissionsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
