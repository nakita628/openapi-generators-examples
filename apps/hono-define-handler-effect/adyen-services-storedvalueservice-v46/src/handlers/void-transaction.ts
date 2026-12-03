import { Hono } from 'hono'
import { postVoidTransactionHandler } from '../routes'

export const voidTransactionHandler = new Hono().post(
  '/voidTransaction',
  postVoidTransactionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
