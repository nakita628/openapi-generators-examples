import { Hono } from 'hono'
import {
  getActionDescribeInstanceTypeOfferingsHandler,
  postActionDescribeInstanceTypeOfferingsHandler,
} from '../routes'

export const actionDescribeInstanceTypeOfferingsHandler = new Hono()
  .get(
    '/#Action=DescribeInstanceTypeOfferings',
    getActionDescribeInstanceTypeOfferingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeInstanceTypeOfferings',
    postActionDescribeInstanceTypeOfferingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
