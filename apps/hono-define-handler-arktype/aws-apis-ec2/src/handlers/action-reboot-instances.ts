import { Hono } from 'hono'
import { getActionRebootInstancesHandler, postActionRebootInstancesHandler } from '../routes'

export const actionRebootInstancesHandler = new Hono()
  .get(
    '/#Action=RebootInstances',
    getActionRebootInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RebootInstances',
    postActionRebootInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
