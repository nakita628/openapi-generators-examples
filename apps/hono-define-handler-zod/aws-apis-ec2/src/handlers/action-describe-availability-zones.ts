import { Hono } from 'hono'
import {
  getActionDescribeAvailabilityZonesHandler,
  postActionDescribeAvailabilityZonesHandler,
} from '../routes'

export const actionDescribeAvailabilityZonesHandler = new Hono()
  .get(
    '/#Action=DescribeAvailabilityZones',
    getActionDescribeAvailabilityZonesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeAvailabilityZones',
    postActionDescribeAvailabilityZonesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
