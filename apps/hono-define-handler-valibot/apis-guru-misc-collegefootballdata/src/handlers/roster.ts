import { Hono } from 'hono'
import { getRosterHandler } from '../routes'

export const rosterHandler = new Hono().get(
  '/roster',
  getRosterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
