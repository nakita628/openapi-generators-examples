import { Hono } from 'hono'

export const encodingHandler = new Hono().get('/encoding/utf8', (c) => { throw new Error('Not implemented') })
