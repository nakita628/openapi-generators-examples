import { Hono } from 'hono'
import { postExtendTransactionHandler } from '../routes'

export const extendTransactionHandler = new Hono().post(
  '/ExtendTransaction',
  postExtendTransactionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
