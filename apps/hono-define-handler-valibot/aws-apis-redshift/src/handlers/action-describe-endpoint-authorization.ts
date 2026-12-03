import { Hono } from 'hono'
import {
  getActionDescribeEndpointAuthorizationHandler,
  postActionDescribeEndpointAuthorizationHandler,
} from '../routes'

export const actionDescribeEndpointAuthorizationHandler = new Hono()
  .get(
    '/#Action=DescribeEndpointAuthorization',
    getActionDescribeEndpointAuthorizationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeEndpointAuthorization',
    postActionDescribeEndpointAuthorizationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
