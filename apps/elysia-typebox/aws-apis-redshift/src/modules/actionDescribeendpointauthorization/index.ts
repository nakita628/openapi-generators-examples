import { Elysia, t } from 'elysia'
import { ActionDescribeendpointauthorizationModel } from './model'

export const actionDescribeendpointauthorization = new Elysia()
  .get('/#Action=DescribeEndpointAuthorization', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeendpointauthorizationModel.GET_DescribeEndpointAuthorizationQuery,
    headers: ActionDescribeendpointauthorizationModel.GET_DescribeEndpointAuthorizationHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Describes an endpoint authorization.',
      operationId: 'GET_DescribeEndpointAuthorization',
    },
  })
  .post('/#Action=DescribeEndpointAuthorization', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeendpointauthorizationModel.POST_DescribeEndpointAuthorizationQuery,
    headers: ActionDescribeendpointauthorizationModel.POST_DescribeEndpointAuthorizationHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Describes an endpoint authorization.',
      operationId: 'POST_DescribeEndpointAuthorization',
    },
  })
