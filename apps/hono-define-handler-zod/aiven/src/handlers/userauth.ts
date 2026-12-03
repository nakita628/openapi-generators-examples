import { Hono } from 'hono'
import { postUserauthHandler, postUserauthLoginOptionsHandler } from '../routes'

export const userauthHandler = new Hono()
  .post(
    '/userauth',
    postUserauthHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/userauth/login_options',
    postUserauthLoginOptionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
