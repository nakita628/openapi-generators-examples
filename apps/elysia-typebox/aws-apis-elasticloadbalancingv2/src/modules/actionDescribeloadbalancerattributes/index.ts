import { Elysia, t } from 'elysia'
import { ActionDescribeloadbalancerattributesModel } from './model'

export const actionDescribeloadbalancerattributes = new Elysia()
  .get('/#Action=DescribeLoadBalancerAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeloadbalancerattributesModel.GET_DescribeLoadBalancerAttributesQuery,
    headers: ActionDescribeloadbalancerattributesModel.GET_DescribeLoadBalancerAttributesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the attributes for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html#load-balancer-attributes">Load balancer attributes</a> in the <i>Application Load Balancers Guide</i> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html#load-balancer-attributes">Load balancer attributes</a> in the <i>Network Load Balancers Guide</i> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/gateway-load-balancers.html#load-balancer-attributes">Load balancer attributes</a> in the <i>Gateway Load Balancers Guide</i> </p> </li> </ul>',
      operationId: 'GET_DescribeLoadBalancerAttributes',
    },
  })
  .post('/#Action=DescribeLoadBalancerAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeloadbalancerattributesModel.POST_DescribeLoadBalancerAttributesQuery,
    headers: ActionDescribeloadbalancerattributesModel.POST_DescribeLoadBalancerAttributesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the attributes for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html#load-balancer-attributes">Load balancer attributes</a> in the <i>Application Load Balancers Guide</i> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html#load-balancer-attributes">Load balancer attributes</a> in the <i>Network Load Balancers Guide</i> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/gateway-load-balancers.html#load-balancer-attributes">Load balancer attributes</a> in the <i>Gateway Load Balancers Guide</i> </p> </li> </ul>',
      operationId: 'POST_DescribeLoadBalancerAttributes',
    },
  })
