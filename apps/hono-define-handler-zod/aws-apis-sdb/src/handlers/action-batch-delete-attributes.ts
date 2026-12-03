import { Hono } from 'hono'
import {
  getActionBatchDeleteAttributesHandler,
  postActionBatchDeleteAttributesHandler,
} from '../routes'

export const actionBatchDeleteAttributesHandler = new Hono()
  .get(
    '/#Action=BatchDeleteAttributes',
    getActionBatchDeleteAttributesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=BatchDeleteAttributes',
    postActionBatchDeleteAttributesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
