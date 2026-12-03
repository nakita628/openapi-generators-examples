import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AutoQRCodeBatchSchema } from '../components'

export const batchHandler = new Hono().post(
  '/batch/qrcode',
  sValidator('json', Schema.toStandardSchemaV1(AutoQRCodeBatchSchema)),
  (c) => { throw new Error('Not implemented') },
)
