import { Hono } from 'hono'

export const errorsHandler = new Hono().get('/errors', (c) => { throw new Error('Not implemented') })
