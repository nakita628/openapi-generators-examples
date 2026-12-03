import { Hono } from 'hono'

export const orgsHandler = new Hono().get('/orgs', (c) => { throw new Error('Not implemented') })
