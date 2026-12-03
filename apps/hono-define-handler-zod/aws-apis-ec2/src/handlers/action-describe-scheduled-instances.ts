import { Hono } from 'hono'
import {
  getActionDescribeScheduledInstancesHandler,
  postActionDescribeScheduledInstancesHandler,
} from '../routes'

export const actionDescribeScheduledInstancesHandler = new Hono()
  .get(
    '/#Action=DescribeScheduledInstances',
    getActionDescribeScheduledInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeScheduledInstances',
    postActionDescribeScheduledInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
