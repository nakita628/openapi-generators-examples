import { Elysia, t } from 'elysia'
import { ActionDescribeloadbalancerpolicytypesModel } from './model'

export const actionDescribeloadbalancerpolicytypes = new Elysia()
  .get('/#Action=DescribeLoadBalancerPolicyTypes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeloadbalancerpolicytypesModel.GET_DescribeLoadBalancerPolicyTypesQuery,
    headers: ActionDescribeloadbalancerpolicytypesModel.GET_DescribeLoadBalancerPolicyTypesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the specified load balancer policy types or all load balancer policy types.</p> <p>The description of each type indicates how it can be used. For example, some policies can be used only with layer 7 listeners, some policies can be used only with layer 4 listeners, and some policies can be used only with your EC2 instances.</p> <p>You can use <a>CreateLoadBalancerPolicy</a> to create a policy configuration for any of these policy types. Then, depending on the policy type, use either <a>SetLoadBalancerPoliciesOfListener</a> or <a>SetLoadBalancerPoliciesForBackendServer</a> to set the policy.</p>',
      operationId: 'GET_DescribeLoadBalancerPolicyTypes',
    },
  })
  .post('/#Action=DescribeLoadBalancerPolicyTypes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeloadbalancerpolicytypesModel.POST_DescribeLoadBalancerPolicyTypesQuery,
    headers: ActionDescribeloadbalancerpolicytypesModel.POST_DescribeLoadBalancerPolicyTypesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the specified load balancer policy types or all load balancer policy types.</p> <p>The description of each type indicates how it can be used. For example, some policies can be used only with layer 7 listeners, some policies can be used only with layer 4 listeners, and some policies can be used only with your EC2 instances.</p> <p>You can use <a>CreateLoadBalancerPolicy</a> to create a policy configuration for any of these policy types. Then, depending on the policy type, use either <a>SetLoadBalancerPoliciesOfListener</a> or <a>SetLoadBalancerPoliciesForBackendServer</a> to set the policy.</p>',
      operationId: 'POST_DescribeLoadBalancerPolicyTypes',
    },
  })
