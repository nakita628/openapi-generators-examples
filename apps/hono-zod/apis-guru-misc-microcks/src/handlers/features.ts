import { Hono } from 'hono'

export const featuresHandler = new Hono().get('/features/config', (c) => { throw new Error('Not implemented') })
