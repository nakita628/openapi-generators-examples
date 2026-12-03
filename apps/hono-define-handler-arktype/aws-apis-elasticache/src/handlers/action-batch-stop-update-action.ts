import { Hono } from 'hono'
import {
  getActionBatchStopUpdateActionHandler,
  postActionBatchStopUpdateActionHandler,
} from '../routes'

export const actionBatchStopUpdateActionHandler = new Hono()
  .get(
    '/#Action=BatchStopUpdateAction',
    getActionBatchStopUpdateActionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=BatchStopUpdateAction',
    postActionBatchStopUpdateActionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
