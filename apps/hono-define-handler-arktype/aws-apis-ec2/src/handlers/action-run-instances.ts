import { Hono } from 'hono'
import { getActionRunInstancesHandler, postActionRunInstancesHandler } from '../routes'

export const actionRunInstancesHandler = new Hono()
  .get(
    '/#Action=RunInstances',
    getActionRunInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RunInstances',
    postActionRunInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
