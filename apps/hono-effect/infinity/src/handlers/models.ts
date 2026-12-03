import { Hono } from 'hono'

export const modelsHandler = new Hono().get('/models', (c) => { throw new Error('Not implemented') })
