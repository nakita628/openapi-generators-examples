import { Hono } from 'hono'
import { getSosBucketsUsageHandler } from '../routes'

export const sosBucketsUsageHandler = new Hono().get(
  '/sos-buckets-usage',
  getSosBucketsUsageHandler(async (c) => { throw new Error('Not implemented') }),
)
