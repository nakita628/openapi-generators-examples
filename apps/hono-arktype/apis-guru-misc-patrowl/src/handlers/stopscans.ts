import { Hono } from 'hono'

export const stopscansHandler = new Hono().get('/stopscans', (c) => { throw new Error('Not implemented') })
