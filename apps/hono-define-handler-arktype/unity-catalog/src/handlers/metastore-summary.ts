import { Hono } from 'hono'
import { getMetastoreSummaryHandler } from '../routes'

export const metastoreSummaryHandler = new Hono().get(
  '/metastore_summary',
  getMetastoreSummaryHandler(async (c) => { throw new Error('Not implemented') }),
)
