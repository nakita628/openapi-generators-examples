import { Hono } from 'hono'
import {
  getActionDescribeNetworkInterfaceAttributeHandler,
  postActionDescribeNetworkInterfaceAttributeHandler,
} from '../routes'

export const actionDescribeNetworkInterfaceAttributeHandler = new Hono()
  .get(
    '/#Action=DescribeNetworkInterfaceAttribute',
    getActionDescribeNetworkInterfaceAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeNetworkInterfaceAttribute',
    postActionDescribeNetworkInterfaceAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
