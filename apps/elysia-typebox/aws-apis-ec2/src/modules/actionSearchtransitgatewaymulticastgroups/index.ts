import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionSearchtransitgatewaymulticastgroupsModel } from './model'

export const actionSearchtransitgatewaymulticastgroups = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=SearchTransitGatewayMulticastGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionSearchtransitgatewaymulticastgroupsModel.GET_SearchTransitGatewayMulticastGroupsQuery,
    headers:
      ActionSearchtransitgatewaymulticastgroupsModel.GET_SearchTransitGatewayMulticastGroupsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Searches one or more transit gateway multicast groups and returns the group membership information.',
      operationId: 'GET_SearchTransitGatewayMulticastGroups',
    },
  })
  .post('/#Action=SearchTransitGatewayMulticastGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionSearchtransitgatewaymulticastgroupsModel.POST_SearchTransitGatewayMulticastGroupsQuery,
    headers:
      ActionSearchtransitgatewaymulticastgroupsModel.POST_SearchTransitGatewayMulticastGroupsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Searches one or more transit gateway multicast groups and returns the group membership information.',
      operationId: 'POST_SearchTransitGatewayMulticastGroups',
    },
  })
