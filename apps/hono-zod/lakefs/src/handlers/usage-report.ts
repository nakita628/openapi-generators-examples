import { Hono } from 'hono'

export const usageReportHandler = new Hono().get('/usage-report/summary', (c) => { throw new Error('Not implemented') })
