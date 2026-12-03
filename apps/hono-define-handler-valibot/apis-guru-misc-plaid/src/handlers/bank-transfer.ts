import { Hono } from 'hono'
import {
  postBankTransferBalanceGetHandler,
  postBankTransferCancelHandler,
  postBankTransferCreateHandler,
  postBankTransferEventListHandler,
  postBankTransferEventSyncHandler,
  postBankTransferGetHandler,
  postBankTransferListHandler,
  postBankTransferMigrateAccountHandler,
  postBankTransferSweepGetHandler,
  postBankTransferSweepListHandler,
} from '../routes'

export const bankTransferHandler = new Hono()
  .post(
    '/bank_transfer/balance/get',
    postBankTransferBalanceGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bank_transfer/cancel',
    postBankTransferCancelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bank_transfer/create',
    postBankTransferCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bank_transfer/event/list',
    postBankTransferEventListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bank_transfer/event/sync',
    postBankTransferEventSyncHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bank_transfer/get',
    postBankTransferGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bank_transfer/list',
    postBankTransferListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bank_transfer/migrate_account',
    postBankTransferMigrateAccountHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bank_transfer/sweep/get',
    postBankTransferSweepGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bank_transfer/sweep/list',
    postBankTransferSweepListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
