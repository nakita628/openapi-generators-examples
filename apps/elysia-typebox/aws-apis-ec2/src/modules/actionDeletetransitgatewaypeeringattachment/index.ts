import { Elysia, t } from 'elysia'
import { ActionDeletetransitgatewaypeeringattachmentModel } from './model'

export const actionDeletetransitgatewaypeeringattachment = new Elysia()
  .get('/#Action=DeleteTransitGatewayPeeringAttachment', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDeletetransitgatewaypeeringattachmentModel.GET_DeleteTransitGatewayPeeringAttachmentQuery,
    headers:
      ActionDeletetransitgatewaypeeringattachmentModel.GET_DeleteTransitGatewayPeeringAttachmentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes a transit gateway peering attachment.',
      operationId: 'GET_DeleteTransitGatewayPeeringAttachment',
    },
  })
  .post('/#Action=DeleteTransitGatewayPeeringAttachment', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDeletetransitgatewaypeeringattachmentModel.POST_DeleteTransitGatewayPeeringAttachmentQuery,
    headers:
      ActionDeletetransitgatewaypeeringattachmentModel.POST_DeleteTransitGatewayPeeringAttachmentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes a transit gateway peering attachment.',
      operationId: 'POST_DeleteTransitGatewayPeeringAttachment',
    },
  })
