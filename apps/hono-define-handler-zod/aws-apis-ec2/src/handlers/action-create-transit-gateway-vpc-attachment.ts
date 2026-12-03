import { Hono } from 'hono'
import {
  getActionCreateTransitGatewayVpcAttachmentHandler,
  postActionCreateTransitGatewayVpcAttachmentHandler,
} from '../routes'

export const actionCreateTransitGatewayVpcAttachmentHandler = new Hono()
  .get(
    '/#Action=CreateTransitGatewayVpcAttachment',
    getActionCreateTransitGatewayVpcAttachmentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateTransitGatewayVpcAttachment',
    postActionCreateTransitGatewayVpcAttachmentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
