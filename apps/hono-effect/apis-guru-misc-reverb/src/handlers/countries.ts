import { Hono } from 'hono'

export const countriesHandler = new Hono().get('/countries', (c) => { throw new Error('Not implemented') })
