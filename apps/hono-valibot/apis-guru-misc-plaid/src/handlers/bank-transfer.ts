import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
    sValidator('json', BankTransferBalanceGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/bank_transfer/cancel', sValidator('json', BankTransferCancelRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/bank_transfer/create', sValidator('json', BankTransferCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/bank_transfer/event/list',
    sValidator('json', BankTransferEventListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bank_transfer/event/sync',
    sValidator('json', BankTransferEventSyncRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/bank_transfer/get', sValidator('json', BankTransferGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/bank_transfer/list', sValidator('json', BankTransferListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/bank_transfer/migrate_account',
    sValidator('json', BankTransferMigrateAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bank_transfer/sweep/get',
    sValidator('json', BankTransferSweepGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bank_transfer/sweep/list',
    sValidator('json', BankTransferSweepListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
