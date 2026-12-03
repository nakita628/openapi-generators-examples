import { Hono } from 'hono'

export const addonsHandler = new Hono().get('/addons/', (c) => { throw new Error('Not implemented') })
