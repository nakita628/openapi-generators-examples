import { Hono } from 'hono'

export const validateHandler = new Hono().get('/validate', (c) => { throw new Error('Not implemented') })
