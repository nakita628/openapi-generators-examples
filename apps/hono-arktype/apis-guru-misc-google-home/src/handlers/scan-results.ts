import { Hono } from 'hono'

export const scanResultsHandler = new Hono().get('/scan_results', (c) => { throw new Error('Not implemented') })
