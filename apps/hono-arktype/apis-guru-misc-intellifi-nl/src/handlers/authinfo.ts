import { Hono } from 'hono'

export const authinfoHandler = new Hono().get('/authinfo', (c) => { throw new Error('Not implemented') })
