import { Hono } from 'hono'
import {
  getActionAcceptTransitGatewayPeeringAttachmentHandler,
  postActionAcceptTransitGatewayPeeringAttachmentHandler,
} from '../routes'

export const actionAcceptTransitGatewayPeeringAttachmentHandler = new Hono()
  .get(
    '/#Action=AcceptTransitGatewayPeeringAttachment',
    getActionAcceptTransitGatewayPeeringAttachmentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AcceptTransitGatewayPeeringAttachment',
    postActionAcceptTransitGatewayPeeringAttachmentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
