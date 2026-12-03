import { Hono } from 'hono'
import {
  getActionDescribeSpotFleetInstancesHandler,
  postActionDescribeSpotFleetInstancesHandler,
} from '../routes'

export const actionDescribeSpotFleetInstancesHandler = new Hono()
  .get(
    '/#Action=DescribeSpotFleetInstances',
    getActionDescribeSpotFleetInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeSpotFleetInstances',
    postActionDescribeSpotFleetInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
