import { Hono } from 'hono'
import {
  getActionDescribeCustomerGatewaysHandler,
  postActionDescribeCustomerGatewaysHandler,
} from '../routes'

export const actionDescribeCustomerGatewaysHandler = new Hono()
  .get(
    '/#Action=DescribeCustomerGateways',
    getActionDescribeCustomerGatewaysHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeCustomerGateways',
    postActionDescribeCustomerGatewaysHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
