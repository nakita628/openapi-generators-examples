import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { VoidPendingRefundRequestSchema } from '../components'

export const voidPendingRefundHandler = new Hono().post(
  '/voidPendingRefund',
  sValidator('json', Schema.toStandardSchemaV1(VoidPendingRefundRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
