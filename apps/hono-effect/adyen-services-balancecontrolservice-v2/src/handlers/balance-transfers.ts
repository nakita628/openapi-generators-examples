import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { BalanceTransferRequestSchema } from '../components'

export const balanceTransfersHandler = new Hono().post(
  '/balanceTransfers',
  sValidator('json', Schema.toStandardSchemaV1(BalanceTransferRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
