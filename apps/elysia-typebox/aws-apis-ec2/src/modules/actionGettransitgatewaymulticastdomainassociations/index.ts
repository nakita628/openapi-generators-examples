import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionGettransitgatewaymulticastdomainassociationsModel } from './model'

export const actionGettransitgatewaymulticastdomainassociations = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=GetTransitGatewayMulticastDomainAssociations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionGettransitgatewaymulticastdomainassociationsModel.GET_GetTransitGatewayMulticastDomainAssociationsQuery,
    headers:
      ActionGettransitgatewaymulticastdomainassociationsModel.GET_GetTransitGatewayMulticastDomainAssociationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Gets information about the associations for the transit gateway multicast domain.',
      operationId: 'GET_GetTransitGatewayMulticastDomainAssociations',
    },
  })
  .post('/#Action=GetTransitGatewayMulticastDomainAssociations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionGettransitgatewaymulticastdomainassociationsModel.POST_GetTransitGatewayMulticastDomainAssociationsQuery,
    headers:
      ActionGettransitgatewaymulticastdomainassociationsModel.POST_GetTransitGatewayMulticastDomainAssociationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Gets information about the associations for the transit gateway multicast domain.',
      operationId: 'POST_GetTransitGatewayMulticastDomainAssociations',
    },
  })
