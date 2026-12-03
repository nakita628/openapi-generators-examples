import { Elysia, t } from 'elysia'
import { ActionDeleteloadbalancerModel } from './model'

export const actionDeleteloadbalancer = new Elysia()
  .get('/#Action=DeleteLoadBalancer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteloadbalancerModel.GET_DeleteLoadBalancerQuery,
    headers: ActionDeleteloadbalancerModel.GET_DeleteLoadBalancerHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Deletes the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. Deleting a load balancer also deletes its listeners.</p> <p>You can't delete a load balancer if deletion protection is enabled. If the load balancer does not exist or has already been deleted, the call succeeds.</p> <p>Deleting a load balancer does not affect its registered targets. For example, your EC2 instances continue to run and are still registered to their target groups. If you no longer need these EC2 instances, you can stop or terminate them.</p>",
      operationId: 'GET_DeleteLoadBalancer',
    },
  })
  .post('/#Action=DeleteLoadBalancer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteloadbalancerModel.POST_DeleteLoadBalancerQuery,
    headers: ActionDeleteloadbalancerModel.POST_DeleteLoadBalancerHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Deletes the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. Deleting a load balancer also deletes its listeners.</p> <p>You can't delete a load balancer if deletion protection is enabled. If the load balancer does not exist or has already been deleted, the call succeeds.</p> <p>Deleting a load balancer does not affect its registered targets. For example, your EC2 instances continue to run and are still registered to their target groups. If you no longer need these EC2 instances, you can stop or terminate them.</p>",
      operationId: 'POST_DeleteLoadBalancer',
    },
  })
