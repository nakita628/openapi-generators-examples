import { Hono } from 'hono'
import {
  getActionDeleteTransitGatewayVpcAttachmentHandler,
  postActionDeleteTransitGatewayVpcAttachmentHandler,
} from '../routes'

export const actionDeleteTransitGatewayVpcAttachmentHandler = new Hono()
  .get(
    '/#Action=DeleteTransitGatewayVpcAttachment',
    getActionDeleteTransitGatewayVpcAttachmentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteTransitGatewayVpcAttachment',
    postActionDeleteTransitGatewayVpcAttachmentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
