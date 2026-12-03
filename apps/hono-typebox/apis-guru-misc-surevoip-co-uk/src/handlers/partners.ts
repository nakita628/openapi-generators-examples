import { Hono } from 'hono'

export const partnersHandler = new Hono().get('/partners', (c) => { throw new Error('Not implemented') })
