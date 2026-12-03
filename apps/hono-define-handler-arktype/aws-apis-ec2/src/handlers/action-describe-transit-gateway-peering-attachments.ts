import { Hono } from 'hono'
import {
  getActionDescribeTransitGatewayPeeringAttachmentsHandler,
  postActionDescribeTransitGatewayPeeringAttachmentsHandler,
} from '../routes'

export const actionDescribeTransitGatewayPeeringAttachmentsHandler = new Hono()
  .get(
    '/#Action=DescribeTransitGatewayPeeringAttachments',
    getActionDescribeTransitGatewayPeeringAttachmentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeTransitGatewayPeeringAttachments',
    postActionDescribeTransitGatewayPeeringAttachmentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
