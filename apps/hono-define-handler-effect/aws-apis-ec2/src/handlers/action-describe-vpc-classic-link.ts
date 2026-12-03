import { Hono } from 'hono'
import {
  getActionDescribeVpcClassicLinkHandler,
  postActionDescribeVpcClassicLinkHandler,
} from '../routes'

export const actionDescribeVpcClassicLinkHandler = new Hono()
  .get(
    '/#Action=DescribeVpcClassicLink',
    getActionDescribeVpcClassicLinkHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeVpcClassicLink',
    postActionDescribeVpcClassicLinkHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
