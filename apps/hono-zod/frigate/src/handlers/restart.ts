import { Hono } from 'hono'

export const restartHandler = new Hono().post('/restart', (c) => { throw new Error('Not implemented') })
