import { Hono } from 'hono'
import {
  getActionDescribeReservedNodeExchangeStatusHandler,
  postActionDescribeReservedNodeExchangeStatusHandler,
} from '../routes'

export const actionDescribeReservedNodeExchangeStatusHandler = new Hono()
  .get(
    '/#Action=DescribeReservedNodeExchangeStatus',
    getActionDescribeReservedNodeExchangeStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeReservedNodeExchangeStatus',
    postActionDescribeReservedNodeExchangeStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
