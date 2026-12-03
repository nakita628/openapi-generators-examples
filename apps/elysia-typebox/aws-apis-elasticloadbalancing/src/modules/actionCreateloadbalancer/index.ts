import { Elysia, t } from 'elysia'
import {
  AccessPointPortSchema,
  InstancePortSchema,
  ListenerSchema,
  ProtocolSchema,
  SSLCertificateIdSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
} from '../../components/schemas'
import { ActionCreateloadbalancerModel } from './model'

export const actionCreateloadbalancer = new Elysia()
  .model({
    AccessPointPort: AccessPointPortSchema,
    InstancePort: InstancePortSchema,
    Listener: ListenerSchema,
    Protocol: ProtocolSchema,
    SSLCertificateId: SSLCertificateIdSchema,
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
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a Classic Load Balancer.</p> <p>You can add listeners, security groups, subnets, and tags when you create your load balancer, or you can add them later using <a>CreateLoadBalancerListeners</a>, <a>ApplySecurityGroupsToLoadBalancer</a>, <a>AttachLoadBalancerToSubnets</a>, and <a>AddTags</a>.</p> <p>To describe your current load balancers, see <a>DescribeLoadBalancers</a>. When you are finished with a load balancer, you can delete it using <a>DeleteLoadBalancer</a>.</p> <p>You can create up to 20 load balancers per region per account. You can request an increase for the number of load balancers for your account. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-limits.html">Limits for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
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
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a Classic Load Balancer.</p> <p>You can add listeners, security groups, subnets, and tags when you create your load balancer, or you can add them later using <a>CreateLoadBalancerListeners</a>, <a>ApplySecurityGroupsToLoadBalancer</a>, <a>AttachLoadBalancerToSubnets</a>, and <a>AddTags</a>.</p> <p>To describe your current load balancers, see <a>DescribeLoadBalancers</a>. When you are finished with a load balancer, you can delete it using <a>DeleteLoadBalancer</a>.</p> <p>You can create up to 20 load balancers per region per account. You can request an increase for the number of load balancers for your account. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-limits.html">Limits for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      operationId: 'POST_CreateLoadBalancer',
    },
  })
