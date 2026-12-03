import { Hono } from 'hono'
import {
  getActionRegisterTransitGatewayMulticastGroupMembersHandler,
  postActionRegisterTransitGatewayMulticastGroupMembersHandler,
} from '../routes'

export const actionRegisterTransitGatewayMulticastGroupMembersHandler = new Hono()
  .get(
    '/#Action=RegisterTransitGatewayMulticastGroupMembers',
    getActionRegisterTransitGatewayMulticastGroupMembersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RegisterTransitGatewayMulticastGroupMembers',
    postActionRegisterTransitGatewayMulticastGroupMembersHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
