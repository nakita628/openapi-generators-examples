import { Hono } from 'hono'
import { getBucketRequestPaymentHandler, putBucketRequestPaymentHandler } from '../routes'

export const bucketRequestPaymentHandler = new Hono()
  .get(
    '/:Bucket#requestPayment',
    getBucketRequestPaymentHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:Bucket#requestPayment',
    putBucketRequestPaymentHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
