import { Hono } from 'hono'
import { getTextOperationsOperationIdHandler } from '../routes'

export const textOperationsHandler = new Hono().get(
  '/textOperations/:operationId',
  getTextOperationsOperationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
