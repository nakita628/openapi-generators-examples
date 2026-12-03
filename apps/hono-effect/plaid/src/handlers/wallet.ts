import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  WalletCreateRequestSchema,
  WalletGetRequestSchema,
  WalletListRequestSchema,
  WalletTransactionExecuteRequestSchema,
  WalletTransactionGetRequestSchema,
  WalletTransactionListRequestSchema,
} from '../components'

export const walletHandler = new Hono()
  .post(
    '/wallet/create',
    sValidator('json', Schema.toStandardSchemaV1(WalletCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet/get',
    sValidator('json', Schema.toStandardSchemaV1(WalletGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet/list',
    sValidator('json', Schema.toStandardSchemaV1(WalletListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet/transaction/execute',
    sValidator('json', Schema.toStandardSchemaV1(WalletTransactionExecuteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet/transaction/get',
    sValidator('json', Schema.toStandardSchemaV1(WalletTransactionGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet/transaction/list',
    sValidator('json', Schema.toStandardSchemaV1(WalletTransactionListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
