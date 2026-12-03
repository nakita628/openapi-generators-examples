import { Hono } from 'hono'

export const intervalsHandler = new Hono().get('/intervals', (c) => { throw new Error('Not implemented') })
