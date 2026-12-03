import { Elysia, t } from 'elysia'
import { ActionEnableavailabilityzonesforloadbalancerModel } from './model'

export const actionEnableavailabilityzonesforloadbalancer = new Elysia()
  .get('/#Action=EnableAvailabilityZonesForLoadBalancer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionEnableavailabilityzonesforloadbalancerModel.GET_EnableAvailabilityZonesForLoadBalancerQuery,
    headers:
      ActionEnableavailabilityzonesforloadbalancerModel.GET_EnableAvailabilityZonesForLoadBalancerHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Adds the specified Availability Zones to the set of Availability Zones for the specified load balancer in EC2-Classic or a default VPC.</p> <p>For load balancers in a non-default VPC, use <a>AttachLoadBalancerToSubnets</a>.</p> <p>The load balancer evenly distributes requests across all its registered Availability Zones that contain instances. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/enable-disable-az.html">Add or Remove Availability Zones</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      operationId: 'GET_EnableAvailabilityZonesForLoadBalancer',
    },
  })
  .post('/#Action=EnableAvailabilityZonesForLoadBalancer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionEnableavailabilityzonesforloadbalancerModel.POST_EnableAvailabilityZonesForLoadBalancerQuery,
    headers:
      ActionEnableavailabilityzonesforloadbalancerModel.POST_EnableAvailabilityZonesForLoadBalancerHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Adds the specified Availability Zones to the set of Availability Zones for the specified load balancer in EC2-Classic or a default VPC.</p> <p>For load balancers in a non-default VPC, use <a>AttachLoadBalancerToSubnets</a>.</p> <p>The load balancer evenly distributes requests across all its registered Availability Zones that contain instances. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/enable-disable-az.html">Add or Remove Availability Zones</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      operationId: 'POST_EnableAvailabilityZonesForLoadBalancer',
    },
  })
