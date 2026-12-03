import { Hono } from 'hono'
import {
  getActionDescribeSpotFleetRequestsHandler,
  postActionDescribeSpotFleetRequestsHandler,
} from '../routes'

export const actionDescribeSpotFleetRequestsHandler = new Hono()
  .get(
    '/#Action=DescribeSpotFleetRequests',
    getActionDescribeSpotFleetRequestsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeSpotFleetRequests',
    postActionDescribeSpotFleetRequestsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
