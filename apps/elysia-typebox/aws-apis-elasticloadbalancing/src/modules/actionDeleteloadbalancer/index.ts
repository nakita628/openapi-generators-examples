import { Elysia, t } from 'elysia'
import { ActionDeleteloadbalancerModel } from './model'

export const actionDeleteloadbalancer = new Elysia()
  .get('/#Action=DeleteLoadBalancer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteloadbalancerModel.GET_DeleteLoadBalancerQuery,
    headers: ActionDeleteloadbalancerModel.GET_DeleteLoadBalancerHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified load balancer.</p> <p>If you are attempting to recreate a load balancer, you must reconfigure all settings. The DNS name associated with a deleted load balancer are no longer usable. The name and associated DNS record of the deleted load balancer no longer exist and traffic sent to any of its IP addresses is no longer delivered to your instances.</p> <p>If the load balancer does not exist or has already been deleted, the call to <code>DeleteLoadBalancer</code> still succeeds.</p>',
      operationId: 'GET_DeleteLoadBalancer',
    },
  })
  .post('/#Action=DeleteLoadBalancer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteloadbalancerModel.POST_DeleteLoadBalancerQuery,
    headers: ActionDeleteloadbalancerModel.POST_DeleteLoadBalancerHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified load balancer.</p> <p>If you are attempting to recreate a load balancer, you must reconfigure all settings. The DNS name associated with a deleted load balancer are no longer usable. The name and associated DNS record of the deleted load balancer no longer exist and traffic sent to any of its IP addresses is no longer delivered to your instances.</p> <p>If the load balancer does not exist or has already been deleted, the call to <code>DeleteLoadBalancer</code> still succeeds.</p>',
      operationId: 'POST_DeleteLoadBalancer',
    },
  })
