import { Hono } from 'hono'
import { postSignupHandler } from '../routes'

export const signupHandler = new Hono().post(
  '/signup',
  postSignupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
