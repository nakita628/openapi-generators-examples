import { Hono } from 'hono'
import { getActionDescribeAlarmsHandler, postActionDescribeAlarmsHandler } from '../routes'

export const actionDescribeAlarmsHandler = new Hono()
  .get(
    '/#Action=DescribeAlarms',
    getActionDescribeAlarmsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeAlarms',
    postActionDescribeAlarmsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
