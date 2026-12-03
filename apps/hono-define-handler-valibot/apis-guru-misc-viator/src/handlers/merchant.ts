import { Hono } from 'hono'
import { postMerchantCancellationHandler } from '../routes'

export const merchantHandler = new Hono().post(
  '/merchant/cancellation',
  postMerchantCancellationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
