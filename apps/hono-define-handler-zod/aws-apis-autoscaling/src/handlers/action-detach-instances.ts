import { Hono } from 'hono'
import { getActionDetachInstancesHandler, postActionDetachInstancesHandler } from '../routes'

export const actionDetachInstancesHandler = new Hono()
  .get(
    '/#Action=DetachInstances',
    getActionDetachInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DetachInstances',
    postActionDetachInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
