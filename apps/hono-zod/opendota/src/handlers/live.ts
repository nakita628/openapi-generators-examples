import { Hono } from 'hono'

export const liveHandler = new Hono().get('/live', (c) => { throw new Error('Not implemented') })
