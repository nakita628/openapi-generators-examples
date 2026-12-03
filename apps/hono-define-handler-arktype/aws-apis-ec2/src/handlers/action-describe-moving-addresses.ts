import { Hono } from 'hono'
import {
  getActionDescribeMovingAddressesHandler,
  postActionDescribeMovingAddressesHandler,
} from '../routes'

export const actionDescribeMovingAddressesHandler = new Hono()
  .get(
    '/#Action=DescribeMovingAddresses',
    getActionDescribeMovingAddressesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeMovingAddresses',
    postActionDescribeMovingAddressesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
