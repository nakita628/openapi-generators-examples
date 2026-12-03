import { Hono } from 'hono'

export const txHandler = new Hono().post('/tx/submit', (c) => { throw new Error('Not implemented') })
