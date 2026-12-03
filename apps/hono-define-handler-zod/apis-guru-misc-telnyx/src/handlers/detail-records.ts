import { Hono } from 'hono'
import { getDetailRecordsHandler } from '../routes'

export const detailRecordsHandler = new Hono().get(
  '/detail_records',
  getDetailRecordsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
