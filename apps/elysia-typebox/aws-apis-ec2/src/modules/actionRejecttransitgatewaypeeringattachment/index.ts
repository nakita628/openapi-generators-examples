import { Elysia, t } from 'elysia'
import { ActionRejecttransitgatewaypeeringattachmentModel } from './model'

export const actionRejecttransitgatewaypeeringattachment = new Elysia()
  .get('/#Action=RejectTransitGatewayPeeringAttachment', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionRejecttransitgatewaypeeringattachmentModel.GET_RejectTransitGatewayPeeringAttachmentQuery,
    headers:
      ActionRejecttransitgatewaypeeringattachmentModel.GET_RejectTransitGatewayPeeringAttachmentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Rejects a transit gateway peering attachment request.',
      operationId: 'GET_RejectTransitGatewayPeeringAttachment',
    },
  })
  .post('/#Action=RejectTransitGatewayPeeringAttachment', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionRejecttransitgatewaypeeringattachmentModel.POST_RejectTransitGatewayPeeringAttachmentQuery,
    headers:
      ActionRejecttransitgatewaypeeringattachmentModel.POST_RejectTransitGatewayPeeringAttachmentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Rejects a transit gateway peering attachment request.',
      operationId: 'POST_RejectTransitGatewayPeeringAttachment',
    },
  })
