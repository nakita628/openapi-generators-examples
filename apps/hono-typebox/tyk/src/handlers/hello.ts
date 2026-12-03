import { Hono } from 'hono'

export const helloHandler = new Hono().get('/hello', (c) => { throw new Error('Not implemented') })
