import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribevpcpeeringconnectionsModel } from './model'

export const actionDescribevpcpeeringconnections = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeVpcPeeringConnections', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribevpcpeeringconnectionsModel.GET_DescribeVpcPeeringConnectionsQuery,
    headers: ActionDescribevpcpeeringconnectionsModel.GET_DescribeVpcPeeringConnectionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more of your VPC peering connections.',
      operationId: 'GET_DescribeVpcPeeringConnections',
    },
  })
  .post('/#Action=DescribeVpcPeeringConnections', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribevpcpeeringconnectionsModel.POST_DescribeVpcPeeringConnectionsQuery,
    headers: ActionDescribevpcpeeringconnectionsModel.POST_DescribeVpcPeeringConnectionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more of your VPC peering connections.',
      operationId: 'POST_DescribeVpcPeeringConnections',
    },
  })
