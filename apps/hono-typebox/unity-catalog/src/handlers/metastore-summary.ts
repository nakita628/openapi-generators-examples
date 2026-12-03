import { Hono } from 'hono'

export const metastoreSummaryHandler = new Hono().get('/metastore_summary', (c) => { throw new Error('Not implemented') })
