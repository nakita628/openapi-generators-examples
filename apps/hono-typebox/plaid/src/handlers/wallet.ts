import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  WalletCreateRequestSchema,
  WalletGetRequestSchema,
  WalletListRequestSchema,
  WalletTransactionExecuteRequestSchema,
  WalletTransactionGetRequestSchema,
  WalletTransactionListRequestSchema,
} from '../components'

export const walletHandler = new Hono()
  .post('/wallet/create', tbValidator('json', WalletCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/wallet/get', tbValidator('json', WalletGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/wallet/list', tbValidator('json', WalletListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/wallet/transaction/execute',
    tbValidator('json', WalletTransactionExecuteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet/transaction/get',
    tbValidator('json', WalletTransactionGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet/transaction/list',
    tbValidator('json', WalletTransactionListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
