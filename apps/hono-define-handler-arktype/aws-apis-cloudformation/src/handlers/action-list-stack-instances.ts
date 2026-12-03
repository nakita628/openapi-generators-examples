import { Hono } from 'hono'
import { getActionListStackInstancesHandler, postActionListStackInstancesHandler } from '../routes'

export const actionListStackInstancesHandler = new Hono()
  .get(
    '/#Action=ListStackInstances',
    getActionListStackInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListStackInstances',
    postActionListStackInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
