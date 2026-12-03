import { Hono } from 'hono'
import { getAuthenticationHandler } from '../routes'

export const authenticationHandler = new Hono().get(
  '/authentication',
  getAuthenticationHandler(async (c) => { throw new Error('Not implemented') }),
)
