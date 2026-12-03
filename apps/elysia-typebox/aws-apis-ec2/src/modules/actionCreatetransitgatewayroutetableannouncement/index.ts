import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreatetransitgatewayroutetableannouncementModel } from './model'

export const actionCreatetransitgatewayroutetableannouncement = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateTransitGatewayRouteTableAnnouncement', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionCreatetransitgatewayroutetableannouncementModel.GET_CreateTransitGatewayRouteTableAnnouncementQuery,
    headers:
      ActionCreatetransitgatewayroutetableannouncementModel.GET_CreateTransitGatewayRouteTableAnnouncementHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Advertises a new transit gateway route table.',
      operationId: 'GET_CreateTransitGatewayRouteTableAnnouncement',
    },
  })
  .post('/#Action=CreateTransitGatewayRouteTableAnnouncement', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionCreatetransitgatewayroutetableannouncementModel.POST_CreateTransitGatewayRouteTableAnnouncementQuery,
    headers:
      ActionCreatetransitgatewayroutetableannouncementModel.POST_CreateTransitGatewayRouteTableAnnouncementHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Advertises a new transit gateway route table.',
      operationId: 'POST_CreateTransitGatewayRouteTableAnnouncement',
    },
  })
