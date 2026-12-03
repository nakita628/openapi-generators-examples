import { Hono } from 'hono'

export const wellKnownHandler = new Hono()
  .get('/.well-known/jwks.json', (c) => { throw new Error('Not implemented') })
  .get('/.well-known/openid-configuration', (c) => { throw new Error('Not implemented') })
