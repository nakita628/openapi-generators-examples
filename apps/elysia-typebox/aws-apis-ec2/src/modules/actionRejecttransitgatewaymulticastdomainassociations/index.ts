import { Elysia, t } from 'elysia'
import { ActionRejecttransitgatewaymulticastdomainassociationsModel } from './model'

export const actionRejecttransitgatewaymulticastdomainassociations = new Elysia()
  .get('/#Action=RejectTransitGatewayMulticastDomainAssociations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionRejecttransitgatewaymulticastdomainassociationsModel.GET_RejectTransitGatewayMulticastDomainAssociationsQuery,
    headers:
      ActionRejecttransitgatewaymulticastdomainassociationsModel.GET_RejectTransitGatewayMulticastDomainAssociationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Rejects a request to associate cross-account subnets with a transit gateway multicast domain.',
      operationId: 'GET_RejectTransitGatewayMulticastDomainAssociations',
    },
  })
  .post('/#Action=RejectTransitGatewayMulticastDomainAssociations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionRejecttransitgatewaymulticastdomainassociationsModel.POST_RejectTransitGatewayMulticastDomainAssociationsQuery,
    headers:
      ActionRejecttransitgatewaymulticastdomainassociationsModel.POST_RejectTransitGatewayMulticastDomainAssociationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Rejects a request to associate cross-account subnets with a transit gateway multicast domain.',
      operationId: 'POST_RejectTransitGatewayMulticastDomainAssociations',
    },
  })
