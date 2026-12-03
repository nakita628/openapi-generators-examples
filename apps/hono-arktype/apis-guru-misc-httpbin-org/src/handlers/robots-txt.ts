import { Hono } from 'hono'

export const robotsTxtHandler = new Hono().get('/robots.txt', (c) => { throw new Error('Not implemented') })
