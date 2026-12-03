import { Hono } from 'hono'

export const recipientsHandler = new Hono().get('/recipients', (c) => { throw new Error('Not implemented') })
