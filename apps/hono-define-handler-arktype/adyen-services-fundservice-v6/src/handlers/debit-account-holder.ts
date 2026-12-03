import { Hono } from 'hono'
import { postDebitAccountHolderHandler } from '../routes'

export const debitAccountHolderHandler = new Hono().post(
  '/debitAccountHolder',
  postDebitAccountHolderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
