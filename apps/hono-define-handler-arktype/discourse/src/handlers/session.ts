import { Hono } from 'hono'
import { postSessionForgotPasswordJsonHandler } from '../routes'

export const sessionHandler = new Hono().post(
  '/session/forgot_password.json',
  postSessionForgotPasswordJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
