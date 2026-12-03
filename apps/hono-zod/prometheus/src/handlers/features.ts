import { Hono } from 'hono'

export const featuresHandler = new Hono().get('/features', (c) => { throw new Error('Not implemented') })
