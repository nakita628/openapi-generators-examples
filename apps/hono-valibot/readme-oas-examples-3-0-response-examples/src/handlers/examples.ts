import { Hono } from 'hono'

export const examplesHandler = new Hono().get('/examples', (c) => { throw new Error('Not implemented') })
