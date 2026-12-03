import { Hono } from 'hono'
import {
  getSecurityCsrfTokenIndexHandler,
  postSecurityLoginHandler,
  postSecurityRefreshHandler,
} from '../routes'

export const securityHandler = new Hono()
  .get(
    '/security/csrf_token/',
    getSecurityCsrfTokenIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/security/login',
    postSecurityLoginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/security/refresh',
    postSecurityRefreshHandler(async (c) => { throw new Error('Not implemented') }),
  )
