import { Hono } from 'hono'
import { getClassifierBusinessBatchIdHandler, getClassifierConsumerBatchIdHandler } from '../routes'

export const classifierHandler = new Hono()
  .get(
    '/classifier/business/batch/:id',
    getClassifierBusinessBatchIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/classifier/consumer/batch/:id',
    getClassifierConsumerBatchIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
