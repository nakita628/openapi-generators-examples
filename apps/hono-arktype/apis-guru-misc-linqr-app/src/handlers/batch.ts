import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AutoQRCodeBatchSchema } from '../components'

export const batchHandler = new Hono().post(
  '/batch/qrcode',
  sValidator('json', AutoQRCodeBatchSchema),
  (c) => { throw new Error('Not implemented') },
)
