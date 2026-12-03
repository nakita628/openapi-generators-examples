import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { RefundNotPaidOutTransfersRequestSchema } from '../components'

export const refundNotPaidOutTransfersHandler = new Hono().post(
  '/refundNotPaidOutTransfers',
  sValidator('json', Schema.toStandardSchemaV1(RefundNotPaidOutTransfersRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
