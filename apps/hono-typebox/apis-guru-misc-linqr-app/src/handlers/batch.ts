import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AutoQRCodeBatchSchema } from '../components'

export const batchHandler = new Hono().post(
  '/batch/qrcode',
  tbValidator('json', AutoQRCodeBatchSchema),
  (c) => { throw new Error('Not implemented') },
)
