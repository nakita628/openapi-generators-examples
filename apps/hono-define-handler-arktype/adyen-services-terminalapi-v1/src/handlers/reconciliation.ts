import { Hono } from 'hono'
import { postReconciliationHandler } from '../routes'

export const reconciliationHandler = new Hono().post(
  '/reconciliation',
  postReconciliationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
