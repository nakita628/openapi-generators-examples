import { Hono } from 'hono'
import { postBatchQrcodeHandler } from '../routes'

export const batchHandler = new Hono().post(
  '/batch/qrcode',
  postBatchQrcodeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
