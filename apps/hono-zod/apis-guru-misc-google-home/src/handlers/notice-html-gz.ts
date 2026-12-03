import { Hono } from 'hono'

export const noticeHtmlGzHandler = new Hono().get('/NOTICE.html.gz', (c) => { throw new Error('Not implemented') })
