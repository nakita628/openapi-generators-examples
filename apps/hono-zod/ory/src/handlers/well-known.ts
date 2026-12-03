import { Hono } from 'hono'

export const wellKnownHandler = new Hono()
  .get('/.well-known/change-password', (c) => { throw new Error('Not implemented') })
  .get('/.well-known/ory/webauthn.js', (c) => { throw new Error('Not implemented') })
