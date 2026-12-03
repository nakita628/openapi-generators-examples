import { Hono } from 'hono'

export const federationHandler = new Hono().get('/federation/servers', (c) => { throw new Error('Not implemented') })
