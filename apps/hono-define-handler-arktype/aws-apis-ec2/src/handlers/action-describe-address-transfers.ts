import { Hono } from 'hono'
import {
  getActionDescribeAddressTransfersHandler,
  postActionDescribeAddressTransfersHandler,
} from '../routes'

export const actionDescribeAddressTransfersHandler = new Hono()
  .get(
    '/#Action=DescribeAddressTransfers',
    getActionDescribeAddressTransfersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeAddressTransfers',
    postActionDescribeAddressTransfersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
