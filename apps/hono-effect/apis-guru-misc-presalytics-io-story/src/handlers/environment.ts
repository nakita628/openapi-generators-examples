import { Hono } from 'hono'

export const environmentHandler = new Hono().get('/environment/', (c) => { throw new Error('Not implemented') })
