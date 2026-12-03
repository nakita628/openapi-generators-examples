import { Hono } from 'hono'
import { getAsyncEventIndexHandler } from '../routes'

export const asyncEventHandler = new Hono().get(
  '/async_event/',
  getAsyncEventIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
