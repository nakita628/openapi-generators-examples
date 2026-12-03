import { Hono } from 'hono'
import { postSigninHandler } from '../routes'

export const signinHandler = new Hono().post(
  '/signin',
  postSigninHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
