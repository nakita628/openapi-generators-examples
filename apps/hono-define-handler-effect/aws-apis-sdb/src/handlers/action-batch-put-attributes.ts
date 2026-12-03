import { Hono } from 'hono'
import { getActionBatchPutAttributesHandler, postActionBatchPutAttributesHandler } from '../routes'

export const actionBatchPutAttributesHandler = new Hono()
  .get(
    '/#Action=BatchPutAttributes',
    getActionBatchPutAttributesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=BatchPutAttributes',
    postActionBatchPutAttributesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
