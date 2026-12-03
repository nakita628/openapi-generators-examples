import { Hono } from 'hono'
import { postSignupHandler, optionsSignupHandler } from '../routes'

export const signupHandler = new Hono()
  .post(
    '/signup',
    postSignupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/signup',
    optionsSignupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
