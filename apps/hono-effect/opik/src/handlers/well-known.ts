import { Hono } from 'hono'

export const wellKnownHandler = new Hono().get('/.well-known/oauth-authorization-server', (c) => { throw new Error('Not implemented') })
