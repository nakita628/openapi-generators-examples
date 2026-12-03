import { Elysia, t } from 'elysia'
import { ActionDeregistertransitgatewaymulticastgroupmembersModel } from './model'

export const actionDeregistertransitgatewaymulticastgroupmembers = new Elysia()
  .get('/#Action=DeregisterTransitGatewayMulticastGroupMembers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDeregistertransitgatewaymulticastgroupmembersModel.GET_DeregisterTransitGatewayMulticastGroupMembersQuery,
    headers:
      ActionDeregistertransitgatewaymulticastgroupmembersModel.GET_DeregisterTransitGatewayMulticastGroupMembersHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deregisters the specified members (network interfaces) from the transit gateway multicast group.',
      operationId: 'GET_DeregisterTransitGatewayMulticastGroupMembers',
    },
  })
  .post('/#Action=DeregisterTransitGatewayMulticastGroupMembers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDeregistertransitgatewaymulticastgroupmembersModel.POST_DeregisterTransitGatewayMulticastGroupMembersQuery,
    headers:
      ActionDeregistertransitgatewaymulticastgroupmembersModel.POST_DeregisterTransitGatewayMulticastGroupMembersHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deregisters the specified members (network interfaces) from the transit gateway multicast group.',
      operationId: 'POST_DeregisterTransitGatewayMulticastGroupMembers',
    },
  })
