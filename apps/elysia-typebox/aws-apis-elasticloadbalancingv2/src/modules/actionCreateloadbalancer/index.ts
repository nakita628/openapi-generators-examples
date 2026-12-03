import { Elysia, t } from 'elysia'
import {
  AllocationIdSchema,
  IPv6AddressSchema,
  PrivateIPv4AddressSchema,
  SubnetIdSchema,
  SubnetMappingSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
} from '../../components/schemas'
import { ActionCreateloadbalancerModel } from './model'

export const actionCreateloadbalancer = new Elysia()
  .model({
    AllocationId: AllocationIdSchema,
    IPv6Address: IPv6AddressSchema,
    PrivateIPv4Address: PrivateIPv4AddressSchema,
    SubnetId: SubnetIdSchema,
    SubnetMapping: SubnetMappingSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
  })
  .get('/#Action=CreateLoadBalancer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateloadbalancerModel.GET_CreateLoadBalancerQuery,
    headers: ActionCreateloadbalancerModel.GET_CreateLoadBalancerHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
      489: t.Void(),
      490: t.Void(),
      491: t.Void(),
      492: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates an Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html">Application Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html">Network Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/gateway-load-balancers.html">Gateway Load Balancers</a> </p> </li> </ul> <p>This operation is idempotent, which means that it completes at most one time. If you attempt to create multiple load balancers with the same settings, each call succeeds.</p>',
      operationId: 'GET_CreateLoadBalancer',
    },
  })
  .post('/#Action=CreateLoadBalancer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateloadbalancerModel.POST_CreateLoadBalancerQuery,
    headers: ActionCreateloadbalancerModel.POST_CreateLoadBalancerHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
      489: t.Void(),
      490: t.Void(),
      491: t.Void(),
      492: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates an Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html">Application Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html">Network Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/gateway-load-balancers.html">Gateway Load Balancers</a> </p> </li> </ul> <p>This operation is idempotent, which means that it completes at most one time. If you attempt to create multiple load balancers with the same settings, each call succeeds.</p>',
      operationId: 'POST_CreateLoadBalancer',
    },
  })
