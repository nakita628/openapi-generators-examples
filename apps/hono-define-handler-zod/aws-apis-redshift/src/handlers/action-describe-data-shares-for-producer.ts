import { Hono } from 'hono'
import {
  getActionDescribeDataSharesForProducerHandler,
  postActionDescribeDataSharesForProducerHandler,
} from '../routes'

export const actionDescribeDataSharesForProducerHandler = new Hono()
  .get(
    '/#Action=DescribeDataSharesForProducer',
    getActionDescribeDataSharesForProducerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeDataSharesForProducer',
    postActionDescribeDataSharesForProducerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
