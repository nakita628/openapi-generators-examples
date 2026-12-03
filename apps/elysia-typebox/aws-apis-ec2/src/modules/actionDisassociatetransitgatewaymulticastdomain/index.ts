import { Elysia, t } from 'elysia'
import { ActionDisassociatetransitgatewaymulticastdomainModel } from './model'

export const actionDisassociatetransitgatewaymulticastdomain = new Elysia()
  .get('/#Action=DisassociateTransitGatewayMulticastDomain', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDisassociatetransitgatewaymulticastdomainModel.GET_DisassociateTransitGatewayMulticastDomainQuery,
    headers:
      ActionDisassociatetransitgatewaymulticastdomainModel.GET_DisassociateTransitGatewayMulticastDomainHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Disassociates the specified subnets from the transit gateway multicast domain. ',
      operationId: 'GET_DisassociateTransitGatewayMulticastDomain',
    },
  })
  .post('/#Action=DisassociateTransitGatewayMulticastDomain', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDisassociatetransitgatewaymulticastdomainModel.POST_DisassociateTransitGatewayMulticastDomainQuery,
    headers:
      ActionDisassociatetransitgatewaymulticastdomainModel.POST_DisassociateTransitGatewayMulticastDomainHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Disassociates the specified subnets from the transit gateway multicast domain. ',
      operationId: 'POST_DisassociateTransitGatewayMulticastDomain',
    },
  })
