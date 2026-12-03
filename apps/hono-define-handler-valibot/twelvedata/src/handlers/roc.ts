import { Hono } from 'hono'
import { getRocHandler } from '../routes'

export const rocHandler = new Hono().get(
  '/roc',
  getRocHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
