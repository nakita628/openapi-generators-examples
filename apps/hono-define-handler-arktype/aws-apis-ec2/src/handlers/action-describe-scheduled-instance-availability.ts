import { Hono } from 'hono'
import {
  getActionDescribeScheduledInstanceAvailabilityHandler,
  postActionDescribeScheduledInstanceAvailabilityHandler,
} from '../routes'

export const actionDescribeScheduledInstanceAvailabilityHandler = new Hono()
  .get(
    '/#Action=DescribeScheduledInstanceAvailability',
    getActionDescribeScheduledInstanceAvailabilityHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeScheduledInstanceAvailability',
    postActionDescribeScheduledInstanceAvailabilityHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
