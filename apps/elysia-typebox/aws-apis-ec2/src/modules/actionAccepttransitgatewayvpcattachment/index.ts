import { Elysia, t } from 'elysia'
import { ActionAccepttransitgatewayvpcattachmentModel } from './model'

export const actionAccepttransitgatewayvpcattachment = new Elysia()
  .get('/#Action=AcceptTransitGatewayVpcAttachment', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAccepttransitgatewayvpcattachmentModel.GET_AcceptTransitGatewayVpcAttachmentQuery,
    headers:
      ActionAccepttransitgatewayvpcattachmentModel.GET_AcceptTransitGatewayVpcAttachmentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Accepts a request to attach a VPC to a transit gateway.</p> <p>The VPC attachment must be in the <code>pendingAcceptance</code> state. Use <a>DescribeTransitGatewayVpcAttachments</a> to view your pending VPC attachment requests. Use <a>RejectTransitGatewayVpcAttachment</a> to reject a VPC attachment request.</p>',
      operationId: 'GET_AcceptTransitGatewayVpcAttachment',
    },
  })
  .post('/#Action=AcceptTransitGatewayVpcAttachment', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAccepttransitgatewayvpcattachmentModel.POST_AcceptTransitGatewayVpcAttachmentQuery,
    headers:
      ActionAccepttransitgatewayvpcattachmentModel.POST_AcceptTransitGatewayVpcAttachmentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Accepts a request to attach a VPC to a transit gateway.</p> <p>The VPC attachment must be in the <code>pendingAcceptance</code> state. Use <a>DescribeTransitGatewayVpcAttachments</a> to view your pending VPC attachment requests. Use <a>RejectTransitGatewayVpcAttachment</a> to reject a VPC attachment request.</p>',
      operationId: 'POST_AcceptTransitGatewayVpcAttachment',
    },
  })
