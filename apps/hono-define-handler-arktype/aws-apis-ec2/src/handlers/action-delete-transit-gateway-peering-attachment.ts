import { Hono } from 'hono'
import {
  getActionDeleteTransitGatewayPeeringAttachmentHandler,
  postActionDeleteTransitGatewayPeeringAttachmentHandler,
} from '../routes'

export const actionDeleteTransitGatewayPeeringAttachmentHandler = new Hono()
  .get(
    '/#Action=DeleteTransitGatewayPeeringAttachment',
    getActionDeleteTransitGatewayPeeringAttachmentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteTransitGatewayPeeringAttachment',
    postActionDeleteTransitGatewayPeeringAttachmentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
