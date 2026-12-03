import { Hono } from 'hono'

export const dumpsHandler = new Hono().post('/dumps', (c) => { throw new Error('Not implemented') })
