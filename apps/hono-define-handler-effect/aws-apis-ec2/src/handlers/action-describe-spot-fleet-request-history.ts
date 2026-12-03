import { Hono } from 'hono'
import {
  getActionDescribeSpotFleetRequestHistoryHandler,
  postActionDescribeSpotFleetRequestHistoryHandler,
} from '../routes'

export const actionDescribeSpotFleetRequestHistoryHandler = new Hono()
  .get(
    '/#Action=DescribeSpotFleetRequestHistory',
    getActionDescribeSpotFleetRequestHistoryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeSpotFleetRequestHistory',
    postActionDescribeSpotFleetRequestHistoryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
