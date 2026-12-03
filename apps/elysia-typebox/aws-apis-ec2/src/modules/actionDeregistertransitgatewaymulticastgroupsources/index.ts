import { Elysia, t } from 'elysia'
import { ActionDeregistertransitgatewaymulticastgroupsourcesModel } from './model'

export const actionDeregistertransitgatewaymulticastgroupsources = new Elysia()
  .get('/#Action=DeregisterTransitGatewayMulticastGroupSources', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDeregistertransitgatewaymulticastgroupsourcesModel.GET_DeregisterTransitGatewayMulticastGroupSourcesQuery,
    headers:
      ActionDeregistertransitgatewaymulticastgroupsourcesModel.GET_DeregisterTransitGatewayMulticastGroupSourcesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deregisters the specified sources (network interfaces) from the transit gateway multicast group.',
      operationId: 'GET_DeregisterTransitGatewayMulticastGroupSources',
    },
  })
  .post('/#Action=DeregisterTransitGatewayMulticastGroupSources', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDeregistertransitgatewaymulticastgroupsourcesModel.POST_DeregisterTransitGatewayMulticastGroupSourcesQuery,
    headers:
      ActionDeregistertransitgatewaymulticastgroupsourcesModel.POST_DeregisterTransitGatewayMulticastGroupSourcesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deregisters the specified sources (network interfaces) from the transit gateway multicast group.',
      operationId: 'POST_DeregisterTransitGatewayMulticastGroupSources',
    },
  })
