import { Hono } from 'hono'
import {
  getActionRunScheduledInstancesHandler,
  postActionRunScheduledInstancesHandler,
} from '../routes'

export const actionRunScheduledInstancesHandler = new Hono()
  .get(
    '/#Action=RunScheduledInstances',
    getActionRunScheduledInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RunScheduledInstances',
    postActionRunScheduledInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
