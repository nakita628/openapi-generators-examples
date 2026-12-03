import { Hono } from 'hono'
import {
  getActionDescribeTransitGatewayMulticastDomainsHandler,
  postActionDescribeTransitGatewayMulticastDomainsHandler,
} from '../routes'

export const actionDescribeTransitGatewayMulticastDomainsHandler = new Hono()
  .get(
    '/#Action=DescribeTransitGatewayMulticastDomains',
    getActionDescribeTransitGatewayMulticastDomainsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeTransitGatewayMulticastDomains',
    postActionDescribeTransitGatewayMulticastDomainsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
