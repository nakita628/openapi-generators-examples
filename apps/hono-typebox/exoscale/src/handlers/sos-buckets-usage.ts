import { Hono } from 'hono'

export const sosBucketsUsageHandler = new Hono().get('/sos-buckets-usage', (c) => { throw new Error('Not implemented') })
