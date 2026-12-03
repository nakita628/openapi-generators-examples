import { Elysia, t } from 'elysia'
import { ActionAttachloadbalancertosubnetsModel } from './model'

export const actionAttachloadbalancertosubnets = new Elysia()
  .get('/#Action=AttachLoadBalancerToSubnets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAttachloadbalancertosubnetsModel.GET_AttachLoadBalancerToSubnetsQuery,
    headers: ActionAttachloadbalancertosubnetsModel.GET_AttachLoadBalancerToSubnetsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Adds one or more subnets to the set of configured subnets for the specified load balancer.</p> <p>The load balancer evenly distributes requests across all registered subnets. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-manage-subnets.html">Add or Remove Subnets for Your Load Balancer in a VPC</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      operationId: 'GET_AttachLoadBalancerToSubnets',
    },
  })
  .post('/#Action=AttachLoadBalancerToSubnets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAttachloadbalancertosubnetsModel.POST_AttachLoadBalancerToSubnetsQuery,
    headers: ActionAttachloadbalancertosubnetsModel.POST_AttachLoadBalancerToSubnetsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Adds one or more subnets to the set of configured subnets for the specified load balancer.</p> <p>The load balancer evenly distributes requests across all registered subnets. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-manage-subnets.html">Add or Remove Subnets for Your Load Balancer in a VPC</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      operationId: 'POST_AttachLoadBalancerToSubnets',
    },
  })
