import { Hono } from 'hono'
import {
  getActionDescribeFleetHistoryHandler,
  postActionDescribeFleetHistoryHandler,
} from '../routes'

export const actionDescribeFleetHistoryHandler = new Hono()
  .get(
    '/#Action=DescribeFleetHistory',
    getActionDescribeFleetHistoryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeFleetHistory',
    postActionDescribeFleetHistoryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
