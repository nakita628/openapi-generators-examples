import { Hono } from 'hono'
import {
  getActionDescribeSpotInstanceRequestsHandler,
  postActionDescribeSpotInstanceRequestsHandler,
} from '../routes'

export const actionDescribeSpotInstanceRequestsHandler = new Hono()
  .get(
    '/#Action=DescribeSpotInstanceRequests',
    getActionDescribeSpotInstanceRequestsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeSpotInstanceRequests',
    postActionDescribeSpotInstanceRequestsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
