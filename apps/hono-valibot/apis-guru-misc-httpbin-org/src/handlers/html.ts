import { Hono } from 'hono'

export const htmlHandler = new Hono().get('/html', (c) => { throw new Error('Not implemented') })
