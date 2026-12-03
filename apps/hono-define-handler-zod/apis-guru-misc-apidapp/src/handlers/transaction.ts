import { Hono } from 'hono'
import {
  postTransactionHandler,
  optionsTransactionHandler,
  getTransactionHashHandler,
  optionsTransactionHashHandler,
  getTransactionHashReceiptHandler,
  optionsTransactionHashReceiptHandler,
} from '../routes'

export const transactionHandler = new Hono()
  .post(
    '/transaction',
    postTransactionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/transaction',
    optionsTransactionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transaction/:hash',
    getTransactionHashHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/transaction/:hash',
    optionsTransactionHashHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transaction/:hash/receipt',
    getTransactionHashReceiptHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/transaction/:hash/receipt',
    optionsTransactionHashReceiptHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
