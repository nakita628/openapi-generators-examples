import { Hono } from 'hono'
import {
  postWalletCreateHandler,
  postWalletGetHandler,
  postWalletListHandler,
  postWalletTransactionExecuteHandler,
  postWalletTransactionGetHandler,
  postWalletTransactionListHandler,
} from '../routes'

export const walletHandler = new Hono()
  .post(
    '/wallet/create',
    postWalletCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wallet/get',
    postWalletGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wallet/list',
    postWalletListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wallet/transaction/execute',
    postWalletTransactionExecuteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wallet/transaction/get',
    postWalletTransactionGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wallet/transaction/list',
    postWalletTransactionListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
