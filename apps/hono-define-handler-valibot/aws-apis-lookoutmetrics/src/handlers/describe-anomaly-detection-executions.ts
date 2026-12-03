import { Hono } from 'hono'
import { postDescribeAnomalyDetectionExecutionsHandler } from '../routes'

export const describeAnomalyDetectionExecutionsHandler = new Hono().post(
  '/DescribeAnomalyDetectionExecutions',
  postDescribeAnomalyDetectionExecutionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
