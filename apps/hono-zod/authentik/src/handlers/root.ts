import { Hono } from 'hono'

export const rootHandler = new Hono().get('/root/config/', (c) => { throw new Error('Not implemented') })
