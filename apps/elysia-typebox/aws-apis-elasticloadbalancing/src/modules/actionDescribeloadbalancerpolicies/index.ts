import { Elysia, t } from 'elysia'
import { ActionDescribeloadbalancerpoliciesModel } from './model'

export const actionDescribeloadbalancerpolicies = new Elysia()
  .get('/#Action=DescribeLoadBalancerPolicies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeloadbalancerpoliciesModel.GET_DescribeLoadBalancerPoliciesQuery,
    headers: ActionDescribeloadbalancerpoliciesModel.GET_DescribeLoadBalancerPoliciesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Describes the specified policies.</p> <p>If you specify a load balancer name, the action returns the descriptions of all policies created for the load balancer. If you specify a policy name associated with your load balancer, the action returns the description of that policy. If you don't specify a load balancer name, the action returns descriptions of the specified sample policies, or descriptions of all sample policies. The names of the sample policies have the <code>ELBSample-</code> prefix.</p>",
      operationId: 'GET_DescribeLoadBalancerPolicies',
    },
  })
  .post('/#Action=DescribeLoadBalancerPolicies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeloadbalancerpoliciesModel.POST_DescribeLoadBalancerPoliciesQuery,
    headers: ActionDescribeloadbalancerpoliciesModel.POST_DescribeLoadBalancerPoliciesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Describes the specified policies.</p> <p>If you specify a load balancer name, the action returns the descriptions of all policies created for the load balancer. If you specify a policy name associated with your load balancer, the action returns the description of that policy. If you don't specify a load balancer name, the action returns descriptions of the specified sample policies, or descriptions of all sample policies. The names of the sample policies have the <code>ELBSample-</code> prefix.</p>",
      operationId: 'POST_DescribeLoadBalancerPolicies',
    },
  })
