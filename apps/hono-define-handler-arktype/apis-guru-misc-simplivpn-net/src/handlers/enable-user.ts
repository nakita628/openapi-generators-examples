import { Hono } from 'hono'
import { postEnableUserHandler } from '../routes'

export const enableUserHandler = new Hono().post(
  '/enable-user',
  postEnableUserHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
