import { Hono } from 'hono'
import { getPerformancereportHandler } from '../routes'

export const performancereportHandler = new Hono().get(
  '/performancereport',
  getPerformancereportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
