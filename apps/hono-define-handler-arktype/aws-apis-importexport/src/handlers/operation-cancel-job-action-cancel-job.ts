import { Hono } from 'hono'
import {
  getOperationCancelJobActionCancelJobHandler,
  postOperationCancelJobActionCancelJobHandler,
} from '../routes'

export const operationCancelJobActionCancelJobHandler = new Hono()
  .get(
    '/#Operation=CancelJob&Action=CancelJob',
    getOperationCancelJobActionCancelJobHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Operation=CancelJob&Action=CancelJob',
    postOperationCancelJobActionCancelJobHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
