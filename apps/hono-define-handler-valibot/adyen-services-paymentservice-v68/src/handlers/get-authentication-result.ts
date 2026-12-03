import { Hono } from 'hono'
import { postGetAuthenticationResultHandler } from '../routes'

export const getAuthenticationResultHandler = new Hono().post(
  '/getAuthenticationResult',
  postGetAuthenticationResultHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
