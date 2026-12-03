import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribetransitgatewaypeeringattachmentsModel } from './model'

export const actionDescribetransitgatewaypeeringattachments = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeTransitGatewayPeeringAttachments', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribetransitgatewaypeeringattachmentsModel.GET_DescribeTransitGatewayPeeringAttachmentsQuery,
    headers:
      ActionDescribetransitgatewaypeeringattachmentsModel.GET_DescribeTransitGatewayPeeringAttachmentsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes your transit gateway peering attachments.',
      operationId: 'GET_DescribeTransitGatewayPeeringAttachments',
    },
  })
  .post('/#Action=DescribeTransitGatewayPeeringAttachments', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribetransitgatewaypeeringattachmentsModel.POST_DescribeTransitGatewayPeeringAttachmentsQuery,
    headers:
      ActionDescribetransitgatewaypeeringattachmentsModel.POST_DescribeTransitGatewayPeeringAttachmentsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes your transit gateway peering attachments.',
      operationId: 'POST_DescribeTransitGatewayPeeringAttachments',
    },
  })
