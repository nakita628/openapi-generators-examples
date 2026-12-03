import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  BankTransferGetRequestSchema,
  BankTransferCreateRequestSchema,
  BankTransferListRequestSchema,
  BankTransferCancelRequestSchema,
  BankTransferEventListRequestSchema,
  BankTransferEventSyncRequestSchema,
  BankTransferSweepGetRequestSchema,
  BankTransferSweepListRequestSchema,
  BankTransferBalanceGetRequestSchema,
  BankTransferMigrateAccountRequestSchema,
} from '../components'

export const bankTransferHandler = new Hono()
  .post(
    '/bank_transfer/get',
    sValidator('json', Schema.toStandardSchemaV1(BankTransferGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bank_transfer/create',
    sValidator('json', Schema.toStandardSchemaV1(BankTransferCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bank_transfer/list',
    sValidator('json', Schema.toStandardSchemaV1(BankTransferListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bank_transfer/cancel',
    sValidator('json', Schema.toStandardSchemaV1(BankTransferCancelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bank_transfer/event/list',
    sValidator('json', Schema.toStandardSchemaV1(BankTransferEventListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bank_transfer/event/sync',
    sValidator('json', Schema.toStandardSchemaV1(BankTransferEventSyncRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bank_transfer/sweep/get',
    sValidator('json', Schema.toStandardSchemaV1(BankTransferSweepGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bank_transfer/sweep/list',
    sValidator('json', Schema.toStandardSchemaV1(BankTransferSweepListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bank_transfer/balance/get',
    sValidator('json', Schema.toStandardSchemaV1(BankTransferBalanceGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bank_transfer/migrate_account',
    sValidator('json', Schema.toStandardSchemaV1(BankTransferMigrateAccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
