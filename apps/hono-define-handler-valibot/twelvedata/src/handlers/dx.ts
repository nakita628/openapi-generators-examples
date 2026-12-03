import { Hono } from 'hono'
import { getDxHandler } from '../routes'

export const dxHandler = new Hono().get(
  '/dx',
  getDxHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
