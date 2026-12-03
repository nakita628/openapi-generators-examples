import { Hono } from 'hono'
import { postChangePasswordHandler } from '../routes'

export const changePasswordHandler = new Hono().post(
  '/changePassword',
  postChangePasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
