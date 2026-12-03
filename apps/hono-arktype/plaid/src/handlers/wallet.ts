import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  WalletCreateRequestSchema,
  WalletGetRequestSchema,
  WalletListRequestSchema,
  WalletTransactionExecuteRequestSchema,
  WalletTransactionGetRequestSchema,
  WalletTransactionListRequestSchema,
} from '../components'

export const walletHandler = new Hono()
  .post('/wallet/create', sValidator('json', WalletCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/wallet/get', sValidator('json', WalletGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/wallet/list', sValidator('json', WalletListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/wallet/transaction/execute',
    sValidator('json', WalletTransactionExecuteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/wallet/transaction/get', sValidator('json', WalletTransactionGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/wallet/transaction/list',
    sValidator('json', WalletTransactionListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
