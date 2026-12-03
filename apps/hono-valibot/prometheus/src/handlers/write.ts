import { Hono } from 'hono'

export const writeHandler = new Hono().post('/write', (c) => { throw new Error('Not implemented') })
