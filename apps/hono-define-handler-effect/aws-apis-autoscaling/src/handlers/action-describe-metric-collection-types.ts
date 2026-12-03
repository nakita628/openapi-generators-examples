import { Hono } from 'hono'
import {
  getActionDescribeMetricCollectionTypesHandler,
  postActionDescribeMetricCollectionTypesHandler,
} from '../routes'

export const actionDescribeMetricCollectionTypesHandler = new Hono()
  .get(
    '/#Action=DescribeMetricCollectionTypes',
    getActionDescribeMetricCollectionTypesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeMetricCollectionTypes',
    postActionDescribeMetricCollectionTypesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
