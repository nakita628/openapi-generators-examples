import { Hono } from 'hono'

export const supportHandler = new Hono().get('/support', (c) => { throw new Error('Not implemented') })
