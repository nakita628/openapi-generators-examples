import { Hono } from 'hono'

export const publickeyHandler = new Hono().get('/publickey', (c) => { throw new Error('Not implemented') })
