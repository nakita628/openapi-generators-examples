import { Hono } from 'hono'
import {
  getActionRejectTransitGatewayVpcAttachmentHandler,
  postActionRejectTransitGatewayVpcAttachmentHandler,
} from '../routes'

export const actionRejectTransitGatewayVpcAttachmentHandler = new Hono()
  .get(
    '/#Action=RejectTransitGatewayVpcAttachment',
    getActionRejectTransitGatewayVpcAttachmentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RejectTransitGatewayVpcAttachment',
    postActionRejectTransitGatewayVpcAttachmentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
