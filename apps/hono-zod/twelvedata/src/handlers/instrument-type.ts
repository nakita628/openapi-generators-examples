import { Hono } from 'hono'

export const instrumentTypeHandler = new Hono().get('/instrument_type', (c) => { throw new Error('Not implemented') })
