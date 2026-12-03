import { Hono } from 'hono'

export const vainfoHandler = new Hono().get('/vainfo', (c) => { throw new Error('Not implemented') })
