import { Elysia, t } from 'elysia'
import { ActionAccepttransitgatewaypeeringattachmentModel } from './model'

export const actionAccepttransitgatewaypeeringattachment = new Elysia()
  .get('/#Action=AcceptTransitGatewayPeeringAttachment', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionAccepttransitgatewaypeeringattachmentModel.GET_AcceptTransitGatewayPeeringAttachmentQuery,
    headers:
      ActionAccepttransitgatewaypeeringattachmentModel.GET_AcceptTransitGatewayPeeringAttachmentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Accepts a transit gateway peering attachment request. The peering attachment must be in the <code>pendingAcceptance</code> state.',
      operationId: 'GET_AcceptTransitGatewayPeeringAttachment',
    },
  })
  .post('/#Action=AcceptTransitGatewayPeeringAttachment', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionAccepttransitgatewaypeeringattachmentModel.POST_AcceptTransitGatewayPeeringAttachmentQuery,
    headers:
      ActionAccepttransitgatewaypeeringattachmentModel.POST_AcceptTransitGatewayPeeringAttachmentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Accepts a transit gateway peering attachment request. The peering attachment must be in the <code>pendingAcceptance</code> state.',
      operationId: 'POST_AcceptTransitGatewayPeeringAttachment',
    },
  })
