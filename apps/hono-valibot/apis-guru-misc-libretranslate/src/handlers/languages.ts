import { Hono } from 'hono'

export const languagesHandler = new Hono().get('/languages', (c) => { throw new Error('Not implemented') })
