import { Hono } from 'hono'
import { getTemaHandler } from '../routes'

export const temaHandler = new Hono().get(
  '/tema',
  getTemaHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
