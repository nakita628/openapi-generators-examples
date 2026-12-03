import { Hono } from 'hono'
import { postDescribeMetricSetHandler } from '../routes'

export const describeMetricSetHandler = new Hono().post(
  '/DescribeMetricSet',
  postDescribeMetricSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
