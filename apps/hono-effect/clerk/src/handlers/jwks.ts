import { Hono } from 'hono'

export const jwksHandler = new Hono().get('/jwks', (c) => { throw new Error('Not implemented') })
