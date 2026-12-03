import { Hono } from 'hono'
import {
  getActionAcceptTransitGatewayVpcAttachmentHandler,
  postActionAcceptTransitGatewayVpcAttachmentHandler,
} from '../routes'

export const actionAcceptTransitGatewayVpcAttachmentHandler = new Hono()
  .get(
    '/#Action=AcceptTransitGatewayVpcAttachment',
    getActionAcceptTransitGatewayVpcAttachmentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AcceptTransitGatewayVpcAttachment',
    postActionAcceptTransitGatewayVpcAttachmentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
