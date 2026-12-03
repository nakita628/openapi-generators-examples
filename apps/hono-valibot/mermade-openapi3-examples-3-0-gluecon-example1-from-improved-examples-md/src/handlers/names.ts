import { Hono } from 'hono'

export const namesHandler = new Hono().get('/names', (c) => { throw new Error('Not implemented') })
