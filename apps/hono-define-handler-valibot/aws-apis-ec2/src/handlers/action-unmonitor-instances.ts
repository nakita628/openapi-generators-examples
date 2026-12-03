import { Hono } from 'hono'
import { getActionUnmonitorInstancesHandler, postActionUnmonitorInstancesHandler } from '../routes'

export const actionUnmonitorInstancesHandler = new Hono()
  .get(
    '/#Action=UnmonitorInstances',
    getActionUnmonitorInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UnmonitorInstances',
    postActionUnmonitorInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
