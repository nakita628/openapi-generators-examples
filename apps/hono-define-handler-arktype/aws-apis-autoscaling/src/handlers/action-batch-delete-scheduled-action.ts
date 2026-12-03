import { Hono } from 'hono'
import {
  getActionBatchDeleteScheduledActionHandler,
  postActionBatchDeleteScheduledActionHandler,
} from '../routes'

export const actionBatchDeleteScheduledActionHandler = new Hono()
  .get(
    '/#Action=BatchDeleteScheduledAction',
    getActionBatchDeleteScheduledActionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=BatchDeleteScheduledAction',
    postActionBatchDeleteScheduledActionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
