import { Hono } from 'hono'

export const ageusdHandler = new Hono().get('/ageusd/info', (c) => { throw new Error('Not implemented') })
