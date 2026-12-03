import { Hono } from 'hono'
import {
  getActionDescribeVerifiedAccessInstancesHandler,
  postActionDescribeVerifiedAccessInstancesHandler,
} from '../routes'

export const actionDescribeVerifiedAccessInstancesHandler = new Hono()
  .get(
    '/#Action=DescribeVerifiedAccessInstances',
    getActionDescribeVerifiedAccessInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeVerifiedAccessInstances',
    postActionDescribeVerifiedAccessInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
