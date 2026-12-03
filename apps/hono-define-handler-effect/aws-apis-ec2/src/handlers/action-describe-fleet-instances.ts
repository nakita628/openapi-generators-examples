import { Hono } from 'hono'
import {
  getActionDescribeFleetInstancesHandler,
  postActionDescribeFleetInstancesHandler,
} from '../routes'

export const actionDescribeFleetInstancesHandler = new Hono()
  .get(
    '/#Action=DescribeFleetInstances',
    getActionDescribeFleetInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeFleetInstances',
    postActionDescribeFleetInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
