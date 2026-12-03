import { Hono } from 'hono'

export const hardwareHandler = new Hono().get('/hardware', (c) => { throw new Error('Not implemented') })
