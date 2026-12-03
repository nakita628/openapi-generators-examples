import { Hono } from 'hono'

export const organizationHandler = new Hono().get('/organization', (c) => { throw new Error('Not implemented') })
