import { Hono } from 'hono'
import { getJwksHandler } from '../routes'

export const jwksHandler = new Hono().get(
  '/jwks',
  getJwksHandler(async (c) => { throw new Error('Not implemented') }),
)
