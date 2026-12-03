import { Hono } from 'hono'

export const hostedHandler = new Hono().get('/hosted', (c) => { throw new Error('Not implemented') })
