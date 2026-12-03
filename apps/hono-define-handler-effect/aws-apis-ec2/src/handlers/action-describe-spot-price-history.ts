import { Hono } from 'hono'
import {
  getActionDescribeSpotPriceHistoryHandler,
  postActionDescribeSpotPriceHistoryHandler,
} from '../routes'

export const actionDescribeSpotPriceHistoryHandler = new Hono()
  .get(
    '/#Action=DescribeSpotPriceHistory',
    getActionDescribeSpotPriceHistoryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeSpotPriceHistory',
    postActionDescribeSpotPriceHistoryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
