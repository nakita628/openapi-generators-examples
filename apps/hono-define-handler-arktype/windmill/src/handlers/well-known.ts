import { Hono } from 'hono'
import { getWellKnownJwksJsonHandler } from '../routes'

export const wellKnownHandler = new Hono().get(
  '/.well-known/jwks.json',
  getWellKnownJwksJsonHandler(async (c) => { throw new Error('Not implemented') }),
)
