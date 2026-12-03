import { Hono } from 'hono'

export const capabilitiesHandler = new Hono().get('/capabilities', (c) => { throw new Error('Not implemented') })
