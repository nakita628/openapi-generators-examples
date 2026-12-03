import { Hono } from 'hono'

export const closeHandler = new Hono().post('/close', (c) => { throw new Error('Not implemented') })
