import { Hono } from 'hono'
import { getChangesHandler } from '../routes'

export const changesHandler = new Hono().get(
  '/changes',
  getChangesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
