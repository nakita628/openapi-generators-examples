import { Hono } from 'hono'

export const listsHandler = new Hono().get('/lists/', (c) => { throw new Error('Not implemented') })
