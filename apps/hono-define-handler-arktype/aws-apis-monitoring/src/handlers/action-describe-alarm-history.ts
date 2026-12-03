import { Hono } from 'hono'
import {
  getActionDescribeAlarmHistoryHandler,
  postActionDescribeAlarmHistoryHandler,
} from '../routes'

export const actionDescribeAlarmHistoryHandler = new Hono()
  .get(
    '/#Action=DescribeAlarmHistory',
    getActionDescribeAlarmHistoryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeAlarmHistory',
    postActionDescribeAlarmHistoryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
