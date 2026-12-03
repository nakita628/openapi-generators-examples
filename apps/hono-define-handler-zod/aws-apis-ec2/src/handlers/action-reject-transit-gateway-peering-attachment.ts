import { Hono } from 'hono'
import {
  getActionRejectTransitGatewayPeeringAttachmentHandler,
  postActionRejectTransitGatewayPeeringAttachmentHandler,
} from '../routes'

export const actionRejectTransitGatewayPeeringAttachmentHandler = new Hono()
  .get(
    '/#Action=RejectTransitGatewayPeeringAttachment',
    getActionRejectTransitGatewayPeeringAttachmentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RejectTransitGatewayPeeringAttachment',
    postActionRejectTransitGatewayPeeringAttachmentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
