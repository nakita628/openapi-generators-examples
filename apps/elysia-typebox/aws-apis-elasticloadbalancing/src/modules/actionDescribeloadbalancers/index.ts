import { Elysia, t } from 'elysia'
import { ActionDescribeloadbalancersModel } from './model'

export const actionDescribeloadbalancers = new Elysia()
  .get('/#Action=DescribeLoadBalancers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeloadbalancersModel.GET_DescribeLoadBalancersQuery,
    headers: ActionDescribeloadbalancersModel.GET_DescribeLoadBalancersHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the specified the load balancers. If no load balancers are specified, the call describes all of your load balancers.',
      operationId: 'GET_DescribeLoadBalancers',
    },
  })
  .post('/#Action=DescribeLoadBalancers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeloadbalancersModel.POST_DescribeLoadBalancersQuery,
    headers: ActionDescribeloadbalancersModel.POST_DescribeLoadBalancersHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the specified the load balancers. If no load balancers are specified, the call describes all of your load balancers.',
      operationId: 'POST_DescribeLoadBalancers',
    },
  })
