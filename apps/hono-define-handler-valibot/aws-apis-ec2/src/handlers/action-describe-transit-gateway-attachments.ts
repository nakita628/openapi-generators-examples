import { Hono } from 'hono'
import {
  getActionDescribeTransitGatewayAttachmentsHandler,
  postActionDescribeTransitGatewayAttachmentsHandler,
} from '../routes'

export const actionDescribeTransitGatewayAttachmentsHandler = new Hono()
  .get(
    '/#Action=DescribeTransitGatewayAttachments',
    getActionDescribeTransitGatewayAttachmentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeTransitGatewayAttachments',
    postActionDescribeTransitGatewayAttachmentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
