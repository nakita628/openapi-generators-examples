import { Hono } from 'hono'
import { postDescribeAnomalyDetectorHandler } from '../routes'

export const describeAnomalyDetectorHandler = new Hono().post(
  '/DescribeAnomalyDetector',
  postDescribeAnomalyDetectorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
