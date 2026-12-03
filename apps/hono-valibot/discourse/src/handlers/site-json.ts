import { Hono } from 'hono'

export const siteJsonHandler = new Hono().get('/site.json', (c) => { throw new Error('Not implemented') })
