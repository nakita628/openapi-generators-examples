import { Hono } from 'hono'
import { postReportsHandler } from '../routes'

export const reportsHandler = new Hono().post(
  '/reports',
  postReportsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
