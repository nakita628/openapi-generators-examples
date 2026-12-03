import { Hono } from 'hono'
import {
  getActionDescribeNetworkInterfacesHandler,
  postActionDescribeNetworkInterfacesHandler,
} from '../routes'

export const actionDescribeNetworkInterfacesHandler = new Hono()
  .get(
    '/#Action=DescribeNetworkInterfaces',
    getActionDescribeNetworkInterfacesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeNetworkInterfaces',
    postActionDescribeNetworkInterfacesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
