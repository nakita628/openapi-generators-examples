import { Hono } from 'hono'
import {
  getRecordedPurchasesRecordedPurchaseIdHandler,
  postRecordedPurchasesHandler,
} from '../routes'

export const recordedPurchasesHandler = new Hono()
  .get(
    '/recorded_purchases/:recorded-purchase-id',
    getRecordedPurchasesRecordedPurchaseIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/recorded_purchases',
    postRecordedPurchasesHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
