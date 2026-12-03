import { Hono } from 'hono'

export const siteHandler = new Hono().get('/site/basic-info.json', (c) => { throw new Error('Not implemented') })
