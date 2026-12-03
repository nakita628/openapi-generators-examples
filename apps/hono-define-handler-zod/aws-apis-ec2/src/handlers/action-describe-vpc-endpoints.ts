import { Hono } from 'hono'
import {
  getActionDescribeVpcEndpointsHandler,
  postActionDescribeVpcEndpointsHandler,
} from '../routes'

export const actionDescribeVpcEndpointsHandler = new Hono()
  .get(
    '/#Action=DescribeVpcEndpoints',
    getActionDescribeVpcEndpointsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeVpcEndpoints',
    postActionDescribeVpcEndpointsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
