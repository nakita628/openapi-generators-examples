import { Hono } from 'hono'
import { getOperationsLogIndexHandler } from '../routes'

export const operationsLogHandler = new Hono().get(
  '/operations-log/',
  getOperationsLogIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
