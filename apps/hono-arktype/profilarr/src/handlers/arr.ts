import { Hono } from 'hono'

export const arrHandler = new Hono().get('/arr', (c) => { throw new Error('Not implemented') })
