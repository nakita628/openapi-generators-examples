import { Hono } from 'hono'

export const getHandler = new Hono().get('/get', (c) => { throw new Error('Not implemented') })
