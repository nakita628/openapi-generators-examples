import { Hono } from 'hono'

export const venuesHandler = new Hono().get('/venues', (c) => { throw new Error('Not implemented') })
