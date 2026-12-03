import { Elysia, t } from 'elysia'
import { ActionAccepttransitgatewaymulticastdomainassociationsModel } from './model'

export const actionAccepttransitgatewaymulticastdomainassociations = new Elysia()
  .get('/#Action=AcceptTransitGatewayMulticastDomainAssociations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionAccepttransitgatewaymulticastdomainassociationsModel.GET_AcceptTransitGatewayMulticastDomainAssociationsQuery,
    headers:
      ActionAccepttransitgatewaymulticastdomainassociationsModel.GET_AcceptTransitGatewayMulticastDomainAssociationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Accepts a request to associate subnets with a transit gateway multicast domain.',
      operationId: 'GET_AcceptTransitGatewayMulticastDomainAssociations',
    },
  })
  .post('/#Action=AcceptTransitGatewayMulticastDomainAssociations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionAccepttransitgatewaymulticastdomainassociationsModel.POST_AcceptTransitGatewayMulticastDomainAssociationsQuery,
    headers:
      ActionAccepttransitgatewaymulticastdomainassociationsModel.POST_AcceptTransitGatewayMulticastDomainAssociationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Accepts a request to associate subnets with a transit gateway multicast domain.',
      operationId: 'POST_AcceptTransitGatewayMulticastDomainAssociations',
    },
  })
