import { Hono } from 'hono'

export const serverSummariesHandler = new Hono().get('/server-summaries', (c) => { throw new Error('Not implemented') })
