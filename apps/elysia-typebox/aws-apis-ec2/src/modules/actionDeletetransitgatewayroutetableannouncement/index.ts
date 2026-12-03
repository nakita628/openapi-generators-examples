import { Elysia, t } from 'elysia'
import { ActionDeletetransitgatewayroutetableannouncementModel } from './model'

export const actionDeletetransitgatewayroutetableannouncement = new Elysia()
  .get('/#Action=DeleteTransitGatewayRouteTableAnnouncement', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDeletetransitgatewayroutetableannouncementModel.GET_DeleteTransitGatewayRouteTableAnnouncementQuery,
    headers:
      ActionDeletetransitgatewayroutetableannouncementModel.GET_DeleteTransitGatewayRouteTableAnnouncementHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Advertises to the transit gateway that a transit gateway route table is deleted.',
      operationId: 'GET_DeleteTransitGatewayRouteTableAnnouncement',
    },
  })
  .post('/#Action=DeleteTransitGatewayRouteTableAnnouncement', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDeletetransitgatewayroutetableannouncementModel.POST_DeleteTransitGatewayRouteTableAnnouncementQuery,
    headers:
      ActionDeletetransitgatewayroutetableannouncementModel.POST_DeleteTransitGatewayRouteTableAnnouncementHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Advertises to the transit gateway that a transit gateway route table is deleted.',
      operationId: 'POST_DeleteTransitGatewayRouteTableAnnouncement',
    },
  })
