import { Hono } from 'hono'
import { getActionDescribeAddressesHandler, postActionDescribeAddressesHandler } from '../routes'

export const actionDescribeAddressesHandler = new Hono()
  .get(
    '/#Action=DescribeAddresses',
    getActionDescribeAddressesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeAddresses',
    postActionDescribeAddressesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
