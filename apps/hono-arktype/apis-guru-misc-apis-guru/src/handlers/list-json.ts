import { Hono } from 'hono'

export const listJsonHandler = new Hono().get('/list.json', (c) => { throw new Error('Not implemented') })
