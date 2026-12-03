import { Hono } from 'hono'

export const authenticationHandler = new Hono().get('/authentication', (c) => { throw new Error('Not implemented') })
