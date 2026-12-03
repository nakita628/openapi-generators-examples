import { Elysia, t } from 'elysia'
import { ActionDescribeendpointaccessModel } from './model'

export const actionDescribeendpointaccess = new Elysia()
  .get('/#Action=DescribeEndpointAccess', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeendpointaccessModel.GET_DescribeEndpointAccessQuery,
    headers: ActionDescribeendpointaccessModel.GET_DescribeEndpointAccessHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Describes a Redshift-managed VPC endpoint.',
      operationId: 'GET_DescribeEndpointAccess',
    },
  })
  .post('/#Action=DescribeEndpointAccess', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeendpointaccessModel.POST_DescribeEndpointAccessQuery,
    headers: ActionDescribeendpointaccessModel.POST_DescribeEndpointAccessHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Describes a Redshift-managed VPC endpoint.',
      operationId: 'POST_DescribeEndpointAccess',
    },
  })
