import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribelocalgatewaysModel } from './model'

export const actionDescribelocalgateways = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeLocalGateways', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribelocalgatewaysModel.GET_DescribeLocalGatewaysQuery,
    headers: ActionDescribelocalgatewaysModel.GET_DescribeLocalGatewaysHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes one or more local gateways. By default, all local gateways are described. Alternatively, you can filter the results.',
      operationId: 'GET_DescribeLocalGateways',
    },
  })
  .post('/#Action=DescribeLocalGateways', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribelocalgatewaysModel.POST_DescribeLocalGatewaysQuery,
    headers: ActionDescribelocalgatewaysModel.POST_DescribeLocalGatewaysHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes one or more local gateways. By default, all local gateways are described. Alternatively, you can filter the results.',
      operationId: 'POST_DescribeLocalGateways',
    },
  })
