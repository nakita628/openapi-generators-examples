import { Hono } from 'hono'
import { getUptodateHandler } from '../routes'

export const uptodateHandler = new Hono().get(
  '/uptodate',
  getUptodateHandler(async (c) => { throw new Error('Not implemented') }),
)
