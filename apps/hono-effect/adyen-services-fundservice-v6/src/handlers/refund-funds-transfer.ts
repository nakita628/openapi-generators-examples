import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { RefundFundsTransferRequestSchema } from '../components'

export const refundFundsTransferHandler = new Hono().post(
  '/refundFundsTransfer',
  sValidator('json', Schema.toStandardSchemaV1(RefundFundsTransferRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
