import { Elysia, t } from 'elysia'
import { ActionDeletetransitgatewaymulticastdomainModel } from './model'

export const actionDeletetransitgatewaymulticastdomain = new Elysia()
  .get('/#Action=DeleteTransitGatewayMulticastDomain', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDeletetransitgatewaymulticastdomainModel.GET_DeleteTransitGatewayMulticastDomainQuery,
    headers:
      ActionDeletetransitgatewaymulticastdomainModel.GET_DeleteTransitGatewayMulticastDomainHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified transit gateway multicast domain.',
      operationId: 'GET_DeleteTransitGatewayMulticastDomain',
    },
  })
  .post('/#Action=DeleteTransitGatewayMulticastDomain', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDeletetransitgatewaymulticastdomainModel.POST_DeleteTransitGatewayMulticastDomainQuery,
    headers:
      ActionDeletetransitgatewaymulticastdomainModel.POST_DeleteTransitGatewayMulticastDomainHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified transit gateway multicast domain.',
      operationId: 'POST_DeleteTransitGatewayMulticastDomain',
    },
  })
