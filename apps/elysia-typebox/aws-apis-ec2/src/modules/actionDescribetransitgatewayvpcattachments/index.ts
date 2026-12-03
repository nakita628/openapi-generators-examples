import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribetransitgatewayvpcattachmentsModel } from './model'

export const actionDescribetransitgatewayvpcattachments = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeTransitGatewayVpcAttachments', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribetransitgatewayvpcattachmentsModel.GET_DescribeTransitGatewayVpcAttachmentsQuery,
    headers:
      ActionDescribetransitgatewayvpcattachmentsModel.GET_DescribeTransitGatewayVpcAttachmentsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes one or more VPC attachments. By default, all VPC attachments are described. Alternatively, you can filter the results.',
      operationId: 'GET_DescribeTransitGatewayVpcAttachments',
    },
  })
  .post('/#Action=DescribeTransitGatewayVpcAttachments', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribetransitgatewayvpcattachmentsModel.POST_DescribeTransitGatewayVpcAttachmentsQuery,
    headers:
      ActionDescribetransitgatewayvpcattachmentsModel.POST_DescribeTransitGatewayVpcAttachmentsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes one or more VPC attachments. By default, all VPC attachments are described. Alternatively, you can filter the results.',
      operationId: 'POST_DescribeTransitGatewayVpcAttachments',
    },
  })
