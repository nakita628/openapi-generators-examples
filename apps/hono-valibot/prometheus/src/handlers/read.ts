import { Hono } from 'hono'

export const readHandler = new Hono().post('/read', (c) => { throw new Error('Not implemented') })
