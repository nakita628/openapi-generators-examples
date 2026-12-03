import { Hono } from 'hono'
import {
  getActionDeregisterTransitGatewayMulticastGroupMembersHandler,
  postActionDeregisterTransitGatewayMulticastGroupMembersHandler,
} from '../routes'

export const actionDeregisterTransitGatewayMulticastGroupMembersHandler = new Hono()
  .get(
    '/#Action=DeregisterTransitGatewayMulticastGroupMembers',
    getActionDeregisterTransitGatewayMulticastGroupMembersHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/#Action=DeregisterTransitGatewayMulticastGroupMembers',
    postActionDeregisterTransitGatewayMulticastGroupMembersHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
