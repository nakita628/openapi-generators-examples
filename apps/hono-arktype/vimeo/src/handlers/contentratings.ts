import { Hono } from 'hono'

export const contentratingsHandler = new Hono().get('/contentratings', (c) => { throw new Error('Not implemented') })
