import { Hono } from 'hono'
import { putForgotUsernameHandler } from '../routes'

export const forgotUsernameHandler = new Hono().put(
  '/forgot-username',
  putForgotUsernameHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
