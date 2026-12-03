import { Hono } from 'hono'

export const locationsHandler = new Hono().get('/locations', (c) => { throw new Error('Not implemented') })
