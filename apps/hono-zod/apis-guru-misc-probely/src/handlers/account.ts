import { Hono } from 'hono'

export const accountHandler = new Hono().get('/account/', (c) => { throw new Error('Not implemented') })
