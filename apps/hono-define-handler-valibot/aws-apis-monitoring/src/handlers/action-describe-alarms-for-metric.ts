import { Hono } from 'hono'
import {
  getActionDescribeAlarmsForMetricHandler,
  postActionDescribeAlarmsForMetricHandler,
} from '../routes'

export const actionDescribeAlarmsForMetricHandler = new Hono()
  .get(
    '/#Action=DescribeAlarmsForMetric',
    getActionDescribeAlarmsForMetricHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeAlarmsForMetric',
    postActionDescribeAlarmsForMetricHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
