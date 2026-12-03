import { Hono } from 'hono'
import { getBasicAuthUserPasswdHandler } from '../routes'

export const basicAuthHandler = new Hono().get(
  '/basic-auth/:user/:passwd',
  getBasicAuthUserPasswdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
