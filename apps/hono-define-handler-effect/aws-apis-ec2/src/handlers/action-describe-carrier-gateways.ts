import { Hono } from 'hono'
import {
  getActionDescribeCarrierGatewaysHandler,
  postActionDescribeCarrierGatewaysHandler,
} from '../routes'

export const actionDescribeCarrierGatewaysHandler = new Hono()
  .get(
    '/#Action=DescribeCarrierGateways',
    getActionDescribeCarrierGatewaysHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeCarrierGateways',
    postActionDescribeCarrierGatewaysHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
