import { Hono } from 'hono'
import { getExportHandler } from '../routes'

export const exportHandler = new Hono().get(
  '/export',
  getExportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
