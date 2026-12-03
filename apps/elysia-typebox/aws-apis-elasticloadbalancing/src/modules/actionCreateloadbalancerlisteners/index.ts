import { Elysia, t } from 'elysia'
import {
  AccessPointPortSchema,
  InstancePortSchema,
  ListenerSchema,
  ProtocolSchema,
  SSLCertificateIdSchema,
} from '../../components/schemas'
import { ActionCreateloadbalancerlistenersModel } from './model'

export const actionCreateloadbalancerlisteners = new Elysia()
  .model({
    AccessPointPort: AccessPointPortSchema,
    InstancePort: InstancePortSchema,
    Listener: ListenerSchema,
    Protocol: ProtocolSchema,
    SSLCertificateId: SSLCertificateIdSchema,
  })
  .get('/#Action=CreateLoadBalancerListeners', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateloadbalancerlistenersModel.GET_CreateLoadBalancerListenersQuery,
    headers: ActionCreateloadbalancerlistenersModel.GET_CreateLoadBalancerListenersHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates one or more listeners for the specified load balancer. If a listener with the specified port does not already exist, it is created; otherwise, the properties of the new listener must match the properties of the existing listener.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-listener-config.html">Listeners for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      operationId: 'GET_CreateLoadBalancerListeners',
    },
  })
  .post('/#Action=CreateLoadBalancerListeners', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateloadbalancerlistenersModel.POST_CreateLoadBalancerListenersQuery,
    headers: ActionCreateloadbalancerlistenersModel.POST_CreateLoadBalancerListenersHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates one or more listeners for the specified load balancer. If a listener with the specified port does not already exist, it is created; otherwise, the properties of the new listener must match the properties of the existing listener.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-listener-config.html">Listeners for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      operationId: 'POST_CreateLoadBalancerListeners',
    },
  })
