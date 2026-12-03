import { Hono } from 'hono'

export const descriptionHandler = new Hono().get('/description', (c) => { throw new Error('Not implemented') })
