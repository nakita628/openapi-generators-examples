import { Hono } from 'hono'
import {
  getActionDescribeNetworkInterfacePermissionsHandler,
  postActionDescribeNetworkInterfacePermissionsHandler,
} from '../routes'

export const actionDescribeNetworkInterfacePermissionsHandler = new Hono()
  .get(
    '/#Action=DescribeNetworkInterfacePermissions',
    getActionDescribeNetworkInterfacePermissionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeNetworkInterfacePermissions',
    postActionDescribeNetworkInterfacePermissionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
