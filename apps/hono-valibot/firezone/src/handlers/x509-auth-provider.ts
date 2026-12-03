import { Hono } from 'hono'

export const x509AuthProviderHandler = new Hono().get('/x509_auth_provider', (c) => { throw new Error('Not implemented') })
