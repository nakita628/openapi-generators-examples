import { Hono } from 'hono'
import { postPurchasesHandler, postPurchasesEstimateHandler } from '../routes'

export const purchasesHandler = new Hono()
  .post(
    '/purchases',
    postPurchasesHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/purchases/estimate',
    postPurchasesEstimateHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
