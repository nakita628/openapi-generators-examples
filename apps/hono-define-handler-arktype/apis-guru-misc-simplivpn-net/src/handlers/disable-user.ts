import { Hono } from 'hono'
import { postDisableUserHandler } from '../routes'

export const disableUserHandler = new Hono().post(
  '/disable-user',
  postDisableUserHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
