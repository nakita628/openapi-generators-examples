import { Hono } from 'hono'
import {
  getActionBatchPutScheduledUpdateGroupActionHandler,
  postActionBatchPutScheduledUpdateGroupActionHandler,
} from '../routes'

export const actionBatchPutScheduledUpdateGroupActionHandler = new Hono()
  .get(
    '/#Action=BatchPutScheduledUpdateGroupAction',
    getActionBatchPutScheduledUpdateGroupActionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=BatchPutScheduledUpdateGroupAction',
    postActionBatchPutScheduledUpdateGroupActionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
