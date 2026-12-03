import { Hono } from 'hono'
import { getOperationsOperationIdHandler } from '../routes'

export const operationsHandler = new Hono().get(
  '/operations/:operation-id',
  getOperationsOperationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
