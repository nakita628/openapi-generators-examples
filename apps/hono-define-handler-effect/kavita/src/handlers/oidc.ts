import { Hono } from 'hono'
import { getOidcLoginHandler, getOidcLogoutHandler } from '../routes'

export const oidcHandler = new Hono()
  .get(
    '/Oidc/login',
    getOidcLoginHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Oidc/logout',
    getOidcLogoutHandler(async (c) => { throw new Error('Not implemented') }),
  )
