import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  BankTransferBalanceGetRequestSchema,
  BankTransferCancelRequestSchema,
  BankTransferCreateRequestSchema,
  BankTransferEventListRequestSchema,
  BankTransferEventSyncRequestSchema,
  BankTransferGetRequestSchema,
  BankTransferListRequestSchema,
  BankTransferMigrateAccountRequestSchema,
  BankTransferSweepGetRequestSchema,
  BankTransferSweepListRequestSchema,
} from '../components'

export const bankTransferHandler = new Hono()
  .post(
    '/bank_transfer/balance/get',
    tbValidator('json', BankTransferBalanceGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/bank_transfer/cancel', tbValidator('json', BankTransferCancelRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/bank_transfer/create', tbValidator('json', BankTransferCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/bank_transfer/event/list',
    tbValidator('json', BankTransferEventListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bank_transfer/event/sync',
    tbValidator('json', BankTransferEventSyncRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/bank_transfer/get', tbValidator('json', BankTransferGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/bank_transfer/list', tbValidator('json', BankTransferListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/bank_transfer/migrate_account',
    tbValidator('json', BankTransferMigrateAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bank_transfer/sweep/get',
    tbValidator('json', BankTransferSweepGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bank_transfer/sweep/list',
    tbValidator('json', BankTransferSweepListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
