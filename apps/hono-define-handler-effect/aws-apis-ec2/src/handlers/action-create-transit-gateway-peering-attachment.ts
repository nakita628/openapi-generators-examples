import { Hono } from 'hono'
import {
  getActionCreateTransitGatewayPeeringAttachmentHandler,
  postActionCreateTransitGatewayPeeringAttachmentHandler,
} from '../routes'

export const actionCreateTransitGatewayPeeringAttachmentHandler = new Hono()
  .get(
    '/#Action=CreateTransitGatewayPeeringAttachment',
    getActionCreateTransitGatewayPeeringAttachmentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateTransitGatewayPeeringAttachment',
    postActionCreateTransitGatewayPeeringAttachmentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
