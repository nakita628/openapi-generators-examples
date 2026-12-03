import { Hono } from 'hono'
import {
  postTransitGatewayRouteTableAttachmentsHandler,
  getTransitGatewayRouteTableAttachmentsAttachmentIdHandler,
} from '../routes'

export const transitGatewayRouteTableAttachmentsHandler = new Hono()
  .post(
    '/transit-gateway-route-table-attachments',
    postTransitGatewayRouteTableAttachmentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transit-gateway-route-table-attachments/:attachmentId',
    getTransitGatewayRouteTableAttachmentsAttachmentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
