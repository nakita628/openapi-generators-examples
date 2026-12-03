import { Hono } from 'hono'
import {
  getActionDescribeVpcClassicLinkDnsSupportHandler,
  postActionDescribeVpcClassicLinkDnsSupportHandler,
} from '../routes'

export const actionDescribeVpcClassicLinkDnsSupportHandler = new Hono()
  .get(
    '/#Action=DescribeVpcClassicLinkDnsSupport',
    getActionDescribeVpcClassicLinkDnsSupportHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeVpcClassicLinkDnsSupport',
    postActionDescribeVpcClassicLinkDnsSupportHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
