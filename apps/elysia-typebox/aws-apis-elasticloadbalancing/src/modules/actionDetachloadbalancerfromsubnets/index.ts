import { Elysia, t } from 'elysia'
import { ActionDetachloadbalancerfromsubnetsModel } from './model'

export const actionDetachloadbalancerfromsubnets = new Elysia()
  .get('/#Action=DetachLoadBalancerFromSubnets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDetachloadbalancerfromsubnetsModel.GET_DetachLoadBalancerFromSubnetsQuery,
    headers: ActionDetachloadbalancerfromsubnetsModel.GET_DetachLoadBalancerFromSubnetsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Removes the specified subnets from the set of configured subnets for the load balancer.</p> <p>After a subnet is removed, all EC2 instances registered with the load balancer in the removed subnet go into the <code>OutOfService</code> state. Then, the load balancer balances the traffic among the remaining routable subnets.</p>',
      operationId: 'GET_DetachLoadBalancerFromSubnets',
    },
  })
  .post('/#Action=DetachLoadBalancerFromSubnets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDetachloadbalancerfromsubnetsModel.POST_DetachLoadBalancerFromSubnetsQuery,
    headers: ActionDetachloadbalancerfromsubnetsModel.POST_DetachLoadBalancerFromSubnetsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Removes the specified subnets from the set of configured subnets for the load balancer.</p> <p>After a subnet is removed, all EC2 instances registered with the load balancer in the removed subnet go into the <code>OutOfService</code> state. Then, the load balancer balances the traffic among the remaining routable subnets.</p>',
      operationId: 'POST_DetachLoadBalancerFromSubnets',
    },
  })
