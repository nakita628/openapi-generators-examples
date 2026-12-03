import { Elysia, t } from 'elysia'
import { ActionDisableavailabilityzonesforloadbalancerModel } from './model'

export const actionDisableavailabilityzonesforloadbalancer = new Elysia()
  .get('/#Action=DisableAvailabilityZonesForLoadBalancer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDisableavailabilityzonesforloadbalancerModel.GET_DisableAvailabilityZonesForLoadBalancerQuery,
    headers:
      ActionDisableavailabilityzonesforloadbalancerModel.GET_DisableAvailabilityZonesForLoadBalancerHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Removes the specified Availability Zones from the set of Availability Zones for the specified load balancer in EC2-Classic or a default VPC.</p> <p>For load balancers in a non-default VPC, use <a>DetachLoadBalancerFromSubnets</a>.</p> <p>There must be at least one Availability Zone registered with a load balancer at all times. After an Availability Zone is removed, all instances registered with the load balancer that are in the removed Availability Zone go into the <code>OutOfService</code> state. Then, the load balancer attempts to equally balance the traffic among its remaining Availability Zones.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/enable-disable-az.html">Add or Remove Availability Zones</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      operationId: 'GET_DisableAvailabilityZonesForLoadBalancer',
    },
  })
  .post('/#Action=DisableAvailabilityZonesForLoadBalancer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDisableavailabilityzonesforloadbalancerModel.POST_DisableAvailabilityZonesForLoadBalancerQuery,
    headers:
      ActionDisableavailabilityzonesforloadbalancerModel.POST_DisableAvailabilityZonesForLoadBalancerHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Removes the specified Availability Zones from the set of Availability Zones for the specified load balancer in EC2-Classic or a default VPC.</p> <p>For load balancers in a non-default VPC, use <a>DetachLoadBalancerFromSubnets</a>.</p> <p>There must be at least one Availability Zone registered with a load balancer at all times. After an Availability Zone is removed, all instances registered with the load balancer that are in the removed Availability Zone go into the <code>OutOfService</code> state. Then, the load balancer attempts to equally balance the traffic among its remaining Availability Zones.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/enable-disable-az.html">Add or Remove Availability Zones</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      operationId: 'POST_DisableAvailabilityZonesForLoadBalancer',
    },
  })
