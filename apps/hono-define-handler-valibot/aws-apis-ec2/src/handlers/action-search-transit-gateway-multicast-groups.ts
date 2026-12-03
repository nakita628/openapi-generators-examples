import { Hono } from 'hono'
import {
  getActionSearchTransitGatewayMulticastGroupsHandler,
  postActionSearchTransitGatewayMulticastGroupsHandler,
} from '../routes'

export const actionSearchTransitGatewayMulticastGroupsHandler = new Hono()
  .get(
    '/#Action=SearchTransitGatewayMulticastGroups',
    getActionSearchTransitGatewayMulticastGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SearchTransitGatewayMulticastGroups',
    postActionSearchTransitGatewayMulticastGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
