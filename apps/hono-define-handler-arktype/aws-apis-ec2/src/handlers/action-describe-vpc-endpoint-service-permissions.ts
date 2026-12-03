import { Hono } from 'hono'
import {
  getActionDescribeVpcEndpointServicePermissionsHandler,
  postActionDescribeVpcEndpointServicePermissionsHandler,
} from '../routes'

export const actionDescribeVpcEndpointServicePermissionsHandler = new Hono()
  .get(
    '/#Action=DescribeVpcEndpointServicePermissions',
    getActionDescribeVpcEndpointServicePermissionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeVpcEndpointServicePermissions',
    postActionDescribeVpcEndpointServicePermissionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
