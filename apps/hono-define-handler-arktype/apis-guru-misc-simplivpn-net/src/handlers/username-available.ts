import { Hono } from 'hono'
import { postUsernameAvailableHandler } from '../routes'

export const usernameAvailableHandler = new Hono().post(
  '/username-available',
  postUsernameAvailableHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
