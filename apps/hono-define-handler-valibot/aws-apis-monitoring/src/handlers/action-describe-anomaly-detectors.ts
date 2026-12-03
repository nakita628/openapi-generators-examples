import { Hono } from 'hono'
import {
  getActionDescribeAnomalyDetectorsHandler,
  postActionDescribeAnomalyDetectorsHandler,
} from '../routes'

export const actionDescribeAnomalyDetectorsHandler = new Hono()
  .get(
    '/#Action=DescribeAnomalyDetectors',
    getActionDescribeAnomalyDetectorsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeAnomalyDetectors',
    postActionDescribeAnomalyDetectorsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
