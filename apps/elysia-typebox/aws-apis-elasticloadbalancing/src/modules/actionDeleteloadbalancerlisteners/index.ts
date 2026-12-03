import { Elysia, t } from 'elysia'
import { ActionDeleteloadbalancerlistenersModel } from './model'

export const actionDeleteloadbalancerlisteners = new Elysia()
  .get('/#Action=DeleteLoadBalancerListeners', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteloadbalancerlistenersModel.GET_DeleteLoadBalancerListenersQuery,
    headers: ActionDeleteloadbalancerlistenersModel.GET_DeleteLoadBalancerListenersHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified listeners from the specified load balancer.',
      operationId: 'GET_DeleteLoadBalancerListeners',
    },
  })
  .post('/#Action=DeleteLoadBalancerListeners', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteloadbalancerlistenersModel.POST_DeleteLoadBalancerListenersQuery,
    headers: ActionDeleteloadbalancerlistenersModel.POST_DeleteLoadBalancerListenersHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified listeners from the specified load balancer.',
      operationId: 'POST_DeleteLoadBalancerListeners',
    },
  })
