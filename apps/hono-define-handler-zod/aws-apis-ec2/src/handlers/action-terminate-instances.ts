import { Hono } from 'hono'
import { getActionTerminateInstancesHandler, postActionTerminateInstancesHandler } from '../routes'

export const actionTerminateInstancesHandler = new Hono()
  .get(
    '/#Action=TerminateInstances',
    getActionTerminateInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=TerminateInstances',
    postActionTerminateInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
