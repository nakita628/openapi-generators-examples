import { Hono } from 'hono'
import { getOperationIdHandler } from '../routes'

export const operationHandler = new Hono().get(
  '/operation/:id',
  getOperationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
