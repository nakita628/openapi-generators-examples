import { Hono } from 'hono'

export const oidcHandler = new Hono().get('/oidc/signing_status', (c) => { throw new Error('Not implemented') })
