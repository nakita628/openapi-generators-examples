import { Hono } from 'hono'
import {
  getActionDescribeStackDriftDetectionStatusHandler,
  postActionDescribeStackDriftDetectionStatusHandler,
} from '../routes'

export const actionDescribeStackDriftDetectionStatusHandler = new Hono()
  .get(
    '/#Action=DescribeStackDriftDetectionStatus',
    getActionDescribeStackDriftDetectionStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeStackDriftDetectionStatus',
    postActionDescribeStackDriftDetectionStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
