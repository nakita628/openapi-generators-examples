import { Hono } from 'hono'
import { postRollbackTransactionHandler } from '../routes'

export const rollbackTransactionHandler = new Hono().post(
  '/RollbackTransaction',
  postRollbackTransactionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
