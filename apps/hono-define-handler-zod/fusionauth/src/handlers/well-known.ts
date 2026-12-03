import { Hono } from 'hono'
import { getWellKnownJwksJsonHandler, getWellKnownOpenidConfigurationHandler } from '../routes'

export const wellKnownHandler = new Hono()
  .get(
    '/.well-known/jwks.json',
    getWellKnownJwksJsonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/.well-known/openid-configuration',
    getWellKnownOpenidConfigurationHandler(async (c) => { throw new Error('Not implemented') }),
  )
