import { Elysia, t } from 'elysia'
import { ActionDeleteloadbalancerpolicyModel } from './model'

export const actionDeleteloadbalancerpolicy = new Elysia()
  .get('/#Action=DeleteLoadBalancerPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteloadbalancerpolicyModel.GET_DeleteLoadBalancerPolicyQuery,
    headers: ActionDeleteloadbalancerpolicyModel.GET_DeleteLoadBalancerPolicyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified policy from the specified load balancer. This policy must not be enabled for any listeners.',
      operationId: 'GET_DeleteLoadBalancerPolicy',
    },
  })
  .post('/#Action=DeleteLoadBalancerPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteloadbalancerpolicyModel.POST_DeleteLoadBalancerPolicyQuery,
    headers: ActionDeleteloadbalancerpolicyModel.POST_DeleteLoadBalancerPolicyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified policy from the specified load balancer. This policy must not be enabled for any listeners.',
      operationId: 'POST_DeleteLoadBalancerPolicy',
    },
  })
