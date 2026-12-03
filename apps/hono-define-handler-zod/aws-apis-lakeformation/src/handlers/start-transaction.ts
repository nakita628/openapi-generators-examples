import { Hono } from 'hono'
import { postStartTransactionHandler } from '../routes'

export const startTransactionHandler = new Hono().post(
  '/StartTransaction',
  postStartTransactionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
