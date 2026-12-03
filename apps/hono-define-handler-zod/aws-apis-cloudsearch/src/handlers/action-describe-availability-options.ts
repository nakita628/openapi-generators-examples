import { Hono } from 'hono'
import {
  getActionDescribeAvailabilityOptionsHandler,
  postActionDescribeAvailabilityOptionsHandler,
} from '../routes'

export const actionDescribeAvailabilityOptionsHandler = new Hono()
  .get(
    '/#Action=DescribeAvailabilityOptions',
    getActionDescribeAvailabilityOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeAvailabilityOptions',
    postActionDescribeAvailabilityOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
