import { Hono } from 'hono'
import { getReportsHandler } from '../routes'

export const reportsHandler = new Hono().get(
  '/reports',
  getReportsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
