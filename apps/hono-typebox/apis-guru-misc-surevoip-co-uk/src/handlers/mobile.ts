import { Hono } from 'hono'

export const mobileHandler = new Hono().get('/mobile', (c) => { throw new Error('Not implemented') })
