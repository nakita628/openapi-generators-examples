import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribetransitgatewayroutetableannouncementsModel } from './model'

export const actionDescribetransitgatewayroutetableannouncements = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeTransitGatewayRouteTableAnnouncements', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribetransitgatewayroutetableannouncementsModel.GET_DescribeTransitGatewayRouteTableAnnouncementsQuery,
    headers:
      ActionDescribetransitgatewayroutetableannouncementsModel.GET_DescribeTransitGatewayRouteTableAnnouncementsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more transit gateway route table advertisements.',
      operationId: 'GET_DescribeTransitGatewayRouteTableAnnouncements',
    },
  })
  .post('/#Action=DescribeTransitGatewayRouteTableAnnouncements', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribetransitgatewayroutetableannouncementsModel.POST_DescribeTransitGatewayRouteTableAnnouncementsQuery,
    headers:
      ActionDescribetransitgatewayroutetableannouncementsModel.POST_DescribeTransitGatewayRouteTableAnnouncementsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more transit gateway route table advertisements.',
      operationId: 'POST_DescribeTransitGatewayRouteTableAnnouncements',
    },
  })
