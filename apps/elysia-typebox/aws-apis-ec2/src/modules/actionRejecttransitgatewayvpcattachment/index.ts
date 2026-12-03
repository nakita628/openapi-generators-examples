import { Elysia, t } from 'elysia'
import { ActionRejecttransitgatewayvpcattachmentModel } from './model'

export const actionRejecttransitgatewayvpcattachment = new Elysia()
  .get('/#Action=RejectTransitGatewayVpcAttachment', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRejecttransitgatewayvpcattachmentModel.GET_RejectTransitGatewayVpcAttachmentQuery,
    headers:
      ActionRejecttransitgatewayvpcattachmentModel.GET_RejectTransitGatewayVpcAttachmentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Rejects a request to attach a VPC to a transit gateway.</p> <p>The VPC attachment must be in the <code>pendingAcceptance</code> state. Use <a>DescribeTransitGatewayVpcAttachments</a> to view your pending VPC attachment requests. Use <a>AcceptTransitGatewayVpcAttachment</a> to accept a VPC attachment request.</p>',
      operationId: 'GET_RejectTransitGatewayVpcAttachment',
    },
  })
  .post('/#Action=RejectTransitGatewayVpcAttachment', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRejecttransitgatewayvpcattachmentModel.POST_RejectTransitGatewayVpcAttachmentQuery,
    headers:
      ActionRejecttransitgatewayvpcattachmentModel.POST_RejectTransitGatewayVpcAttachmentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Rejects a request to attach a VPC to a transit gateway.</p> <p>The VPC attachment must be in the <code>pendingAcceptance</code> state. Use <a>DescribeTransitGatewayVpcAttachments</a> to view your pending VPC attachment requests. Use <a>AcceptTransitGatewayVpcAttachment</a> to accept a VPC attachment request.</p>',
      operationId: 'POST_RejectTransitGatewayVpcAttachment',
    },
  })
