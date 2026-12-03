import { Hono } from 'hono'

export const faviconIcoHandler = new Hono().get('/favicon.ico', (c) => { throw new Error('Not implemented') })
