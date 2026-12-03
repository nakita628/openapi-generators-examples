import { Hono } from 'hono'
import {
  getActionModifyTransitGatewayVpcAttachmentHandler,
  postActionModifyTransitGatewayVpcAttachmentHandler,
} from '../routes'

export const actionModifyTransitGatewayVpcAttachmentHandler = new Hono()
  .get(
    '/#Action=ModifyTransitGatewayVpcAttachment',
    getActionModifyTransitGatewayVpcAttachmentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyTransitGatewayVpcAttachment',
    postActionModifyTransitGatewayVpcAttachmentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
