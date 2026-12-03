import { Hono } from 'hono'

export const providersHandler = new Hono().get('/providers', (c) => { throw new Error('Not implemented') })
