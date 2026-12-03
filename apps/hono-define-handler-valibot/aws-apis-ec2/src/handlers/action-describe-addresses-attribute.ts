import { Hono } from 'hono'
import {
  getActionDescribeAddressesAttributeHandler,
  postActionDescribeAddressesAttributeHandler,
} from '../routes'

export const actionDescribeAddressesAttributeHandler = new Hono()
  .get(
    '/#Action=DescribeAddressesAttribute',
    getActionDescribeAddressesAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeAddressesAttribute',
    postActionDescribeAddressesAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
