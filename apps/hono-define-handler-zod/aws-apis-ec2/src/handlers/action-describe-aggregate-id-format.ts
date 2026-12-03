import { Hono } from 'hono'
import {
  getActionDescribeAggregateIdFormatHandler,
  postActionDescribeAggregateIdFormatHandler,
} from '../routes'

export const actionDescribeAggregateIdFormatHandler = new Hono()
  .get(
    '/#Action=DescribeAggregateIdFormat',
    getActionDescribeAggregateIdFormatHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeAggregateIdFormat',
    postActionDescribeAggregateIdFormatHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
