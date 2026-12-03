import { Hono } from 'hono'
import {
  getActionDescribeVpcEndpointServicesHandler,
  postActionDescribeVpcEndpointServicesHandler,
} from '../routes'

export const actionDescribeVpcEndpointServicesHandler = new Hono()
  .get(
    '/#Action=DescribeVpcEndpointServices',
    getActionDescribeVpcEndpointServicesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeVpcEndpointServices',
    postActionDescribeVpcEndpointServicesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
