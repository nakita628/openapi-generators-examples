import { Hono } from 'hono'

export const portingHandler = new Hono().get('/porting', (c) => { throw new Error('Not implemented') })
