import { Hono } from 'hono'
import { postUpdateUsernameHandler } from '../routes'

export const updateUsernameHandler = new Hono().post(
  '/update_username',
  postUpdateUsernameHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
