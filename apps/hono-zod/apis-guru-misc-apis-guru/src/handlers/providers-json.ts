import { Hono } from 'hono'

export const providersJsonHandler = new Hono().get('/providers.json', (c) => { throw new Error('Not implemented') })
