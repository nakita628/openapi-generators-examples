import { Hono } from 'hono'

export const schemaHandler = new Hono().get('/schema', (c) => { throw new Error('Not implemented') })
