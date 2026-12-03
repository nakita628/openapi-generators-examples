import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribetransitgatewayattachmentsModel } from './model'

export const actionDescribetransitgatewayattachments = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeTransitGatewayAttachments', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetransitgatewayattachmentsModel.GET_DescribeTransitGatewayAttachmentsQuery,
    headers:
      ActionDescribetransitgatewayattachmentsModel.GET_DescribeTransitGatewayAttachmentsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes one or more attachments between resources and transit gateways. By default, all attachments are described. Alternatively, you can filter the results by attachment ID, attachment state, resource ID, or resource owner.',
      operationId: 'GET_DescribeTransitGatewayAttachments',
    },
  })
  .post('/#Action=DescribeTransitGatewayAttachments', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetransitgatewayattachmentsModel.POST_DescribeTransitGatewayAttachmentsQuery,
    headers:
      ActionDescribetransitgatewayattachmentsModel.POST_DescribeTransitGatewayAttachmentsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes one or more attachments between resources and transit gateways. By default, all attachments are described. Alternatively, you can filter the results by attachment ID, attachment state, resource ID, or resource owner.',
      operationId: 'POST_DescribeTransitGatewayAttachments',
    },
  })
