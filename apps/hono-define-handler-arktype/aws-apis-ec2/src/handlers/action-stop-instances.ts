import { Hono } from 'hono'
import { getActionStopInstancesHandler, postActionStopInstancesHandler } from '../routes'

export const actionStopInstancesHandler = new Hono()
  .get(
    '/#Action=StopInstances',
    getActionStopInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=StopInstances',
    postActionStopInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
