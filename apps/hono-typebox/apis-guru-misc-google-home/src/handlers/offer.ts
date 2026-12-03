import { Hono } from 'hono'

export const offerHandler = new Hono().get('/offer', (c) => { throw new Error('Not implemented') })
