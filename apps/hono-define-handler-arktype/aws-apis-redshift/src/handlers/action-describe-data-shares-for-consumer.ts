import { Hono } from 'hono'
import {
  getActionDescribeDataSharesForConsumerHandler,
  postActionDescribeDataSharesForConsumerHandler,
} from '../routes'

export const actionDescribeDataSharesForConsumerHandler = new Hono()
  .get(
    '/#Action=DescribeDataSharesForConsumer',
    getActionDescribeDataSharesForConsumerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeDataSharesForConsumer',
    postActionDescribeDataSharesForConsumerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
