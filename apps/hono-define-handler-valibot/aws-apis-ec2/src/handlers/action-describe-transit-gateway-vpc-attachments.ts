import { Hono } from 'hono'
import {
  getActionDescribeTransitGatewayVpcAttachmentsHandler,
  postActionDescribeTransitGatewayVpcAttachmentsHandler,
} from '../routes'

export const actionDescribeTransitGatewayVpcAttachmentsHandler = new Hono()
  .get(
    '/#Action=DescribeTransitGatewayVpcAttachments',
    getActionDescribeTransitGatewayVpcAttachmentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeTransitGatewayVpcAttachments',
    postActionDescribeTransitGatewayVpcAttachmentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
