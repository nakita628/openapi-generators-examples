import { Hono } from 'hono'
import {
  getActionGetTransitGatewayAttachmentPropagationsHandler,
  postActionGetTransitGatewayAttachmentPropagationsHandler,
} from '../routes'

export const actionGetTransitGatewayAttachmentPropagationsHandler = new Hono()
  .get(
    '/#Action=GetTransitGatewayAttachmentPropagations',
    getActionGetTransitGatewayAttachmentPropagationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetTransitGatewayAttachmentPropagations',
    postActionGetTransitGatewayAttachmentPropagationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
