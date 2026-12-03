import { Hono } from 'hono'

export const servicepacksHandler = new Hono().get('/servicepacks', (c) => { throw new Error('Not implemented') })
