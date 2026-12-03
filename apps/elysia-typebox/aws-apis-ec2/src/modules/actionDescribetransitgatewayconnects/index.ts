import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribetransitgatewayconnectsModel } from './model'

export const actionDescribetransitgatewayconnects = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeTransitGatewayConnects', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetransitgatewayconnectsModel.GET_DescribeTransitGatewayConnectsQuery,
    headers: ActionDescribetransitgatewayconnectsModel.GET_DescribeTransitGatewayConnectsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more Connect attachments.',
      operationId: 'GET_DescribeTransitGatewayConnects',
    },
  })
  .post('/#Action=DescribeTransitGatewayConnects', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetransitgatewayconnectsModel.POST_DescribeTransitGatewayConnectsQuery,
    headers: ActionDescribetransitgatewayconnectsModel.POST_DescribeTransitGatewayConnectsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more Connect attachments.',
      operationId: 'POST_DescribeTransitGatewayConnects',
    },
  })
