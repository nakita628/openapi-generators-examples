import { Hono } from 'hono'
import {
  getActionDescribeVerifiedAccessEndpointsHandler,
  postActionDescribeVerifiedAccessEndpointsHandler,
} from '../routes'

export const actionDescribeVerifiedAccessEndpointsHandler = new Hono()
  .get(
    '/#Action=DescribeVerifiedAccessEndpoints',
    getActionDescribeVerifiedAccessEndpointsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeVerifiedAccessEndpoints',
    postActionDescribeVerifiedAccessEndpointsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
