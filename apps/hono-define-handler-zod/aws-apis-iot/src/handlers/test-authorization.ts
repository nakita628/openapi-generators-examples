import { Hono } from 'hono'
import { postTestAuthorizationHandler } from '../routes'

export const testAuthorizationHandler = new Hono().post(
  '/test-authorization',
  postTestAuthorizationHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
