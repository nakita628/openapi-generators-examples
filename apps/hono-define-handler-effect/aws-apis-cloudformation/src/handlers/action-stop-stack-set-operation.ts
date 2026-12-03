import { Hono } from 'hono'
import {
  getActionStopStackSetOperationHandler,
  postActionStopStackSetOperationHandler,
} from '../routes'

export const actionStopStackSetOperationHandler = new Hono()
  .get(
    '/#Action=StopStackSetOperation',
    getActionStopStackSetOperationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=StopStackSetOperation',
    postActionStopStackSetOperationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
