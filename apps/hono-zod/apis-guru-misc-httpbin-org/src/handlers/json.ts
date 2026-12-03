import { Hono } from 'hono'

export const jsonHandler = new Hono().get('/json', (c) => { throw new Error('Not implemented') })
