import { Hono } from 'hono'
import { putReindexHandler } from '../routes'

export const reindexHandler = new Hono().put(
  '/reindex',
  putReindexHandler(async (c) => { throw new Error('Not implemented') }),
)
