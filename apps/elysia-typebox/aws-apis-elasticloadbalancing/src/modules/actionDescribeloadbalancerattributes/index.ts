import { Elysia, t } from 'elysia'
import { ActionDescribeloadbalancerattributesModel } from './model'

export const actionDescribeloadbalancerattributes = new Elysia()
  .get('/#Action=DescribeLoadBalancerAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeloadbalancerattributesModel.GET_DescribeLoadBalancerAttributesQuery,
    headers: ActionDescribeloadbalancerattributesModel.GET_DescribeLoadBalancerAttributesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the attributes for the specified load balancer.',
      operationId: 'GET_DescribeLoadBalancerAttributes',
    },
  })
  .post('/#Action=DescribeLoadBalancerAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeloadbalancerattributesModel.POST_DescribeLoadBalancerAttributesQuery,
    headers: ActionDescribeloadbalancerattributesModel.POST_DescribeLoadBalancerAttributesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the attributes for the specified load balancer.',
      operationId: 'POST_DescribeLoadBalancerAttributes',
    },
  })
