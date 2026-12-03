import { Hono } from 'hono'
import { getHiddenBasicAuthUserPasswdHandler } from '../routes'

export const hiddenBasicAuthHandler = new Hono().get(
  '/hidden-basic-auth/:user/:passwd',
  getHiddenBasicAuthUserPasswdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
