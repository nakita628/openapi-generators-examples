import { Hono } from 'hono'

export const test2Handler = new Hono().get('/test2', (c) => { throw new Error('Not implemented') })
