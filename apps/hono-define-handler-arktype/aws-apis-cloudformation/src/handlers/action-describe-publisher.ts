import { Hono } from 'hono'
import { getActionDescribePublisherHandler, postActionDescribePublisherHandler } from '../routes'

export const actionDescribePublisherHandler = new Hono()
  .get(
    '/#Action=DescribePublisher',
    getActionDescribePublisherHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribePublisher',
    postActionDescribePublisherHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
