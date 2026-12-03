import { Hono } from 'hono'
import {
  getActionDescribeEndpointAccessHandler,
  postActionDescribeEndpointAccessHandler,
} from '../routes'

export const actionDescribeEndpointAccessHandler = new Hono()
  .get(
    '/#Action=DescribeEndpointAccess',
    getActionDescribeEndpointAccessHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeEndpointAccess',
    postActionDescribeEndpointAccessHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
