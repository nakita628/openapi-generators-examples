import { Hono } from 'hono'

export const pathHandler = new Hono().put('/path', (c) => { throw new Error('Not implemented') })
