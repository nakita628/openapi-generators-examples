import { Hono } from 'hono'

export const videoHandler = new Hono().get('/video/variants', (c) => { throw new Error('Not implemented') })
