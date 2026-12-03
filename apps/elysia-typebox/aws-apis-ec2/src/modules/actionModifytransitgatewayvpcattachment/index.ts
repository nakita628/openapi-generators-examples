import { Elysia, t } from 'elysia'
import {
  ApplianceModeSupportValueSchema,
  DnsSupportValueSchema,
  Ipv6SupportValueSchema,
} from '../../components/schemas'
import { ActionModifytransitgatewayvpcattachmentModel } from './model'

export const actionModifytransitgatewayvpcattachment = new Elysia()
  .model({
    ApplianceModeSupportValue: ApplianceModeSupportValueSchema,
    DnsSupportValue: DnsSupportValueSchema,
    Ipv6SupportValue: Ipv6SupportValueSchema,
  })
  .get('/#Action=ModifyTransitGatewayVpcAttachment', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifytransitgatewayvpcattachmentModel.GET_ModifyTransitGatewayVpcAttachmentQuery,
    headers:
      ActionModifytransitgatewayvpcattachmentModel.GET_ModifyTransitGatewayVpcAttachmentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the specified VPC attachment.',
      operationId: 'GET_ModifyTransitGatewayVpcAttachment',
    },
  })
  .post('/#Action=ModifyTransitGatewayVpcAttachment', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifytransitgatewayvpcattachmentModel.POST_ModifyTransitGatewayVpcAttachmentQuery,
    headers:
      ActionModifytransitgatewayvpcattachmentModel.POST_ModifyTransitGatewayVpcAttachmentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the specified VPC attachment.',
      operationId: 'POST_ModifyTransitGatewayVpcAttachment',
    },
  })
