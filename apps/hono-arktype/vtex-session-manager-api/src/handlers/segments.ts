import { Hono } from 'hono'

export const segmentsHandler = new Hono().get('/segments', (c) => { throw new Error('Not implemented') })
