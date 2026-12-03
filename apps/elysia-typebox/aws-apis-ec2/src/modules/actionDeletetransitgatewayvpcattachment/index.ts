import { Elysia, t } from 'elysia'
import { ActionDeletetransitgatewayvpcattachmentModel } from './model'

export const actionDeletetransitgatewayvpcattachment = new Elysia()
  .get('/#Action=DeleteTransitGatewayVpcAttachment', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletetransitgatewayvpcattachmentModel.GET_DeleteTransitGatewayVpcAttachmentQuery,
    headers:
      ActionDeletetransitgatewayvpcattachmentModel.GET_DeleteTransitGatewayVpcAttachmentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified VPC attachment.',
      operationId: 'GET_DeleteTransitGatewayVpcAttachment',
    },
  })
  .post('/#Action=DeleteTransitGatewayVpcAttachment', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletetransitgatewayvpcattachmentModel.POST_DeleteTransitGatewayVpcAttachmentQuery,
    headers:
      ActionDeletetransitgatewayvpcattachmentModel.POST_DeleteTransitGatewayVpcAttachmentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified VPC attachment.',
      operationId: 'POST_DeleteTransitGatewayVpcAttachment',
    },
  })
