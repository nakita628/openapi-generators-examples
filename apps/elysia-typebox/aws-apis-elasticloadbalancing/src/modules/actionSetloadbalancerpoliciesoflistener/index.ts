import { Elysia, t } from 'elysia'
import { ActionSetloadbalancerpoliciesoflistenerModel } from './model'

export const actionSetloadbalancerpoliciesoflistener = new Elysia()
  .get('/#Action=SetLoadBalancerPoliciesOfListener', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetloadbalancerpoliciesoflistenerModel.GET_SetLoadBalancerPoliciesOfListenerQuery,
    headers:
      ActionSetloadbalancerpoliciesoflistenerModel.GET_SetLoadBalancerPoliciesOfListenerHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Replaces the current set of policies for the specified load balancer port with the specified set of policies.</p> <p>To enable back-end server authentication, use <a>SetLoadBalancerPoliciesForBackendServer</a>.</p> <p>For more information about setting policies, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/ssl-config-update.html">Update the SSL Negotiation Configuration</a>, <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-sticky-sessions.html#enable-sticky-sessions-duration">Duration-Based Session Stickiness</a>, and <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-sticky-sessions.html#enable-sticky-sessions-application">Application-Controlled Session Stickiness</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      operationId: 'GET_SetLoadBalancerPoliciesOfListener',
    },
  })
  .post('/#Action=SetLoadBalancerPoliciesOfListener', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetloadbalancerpoliciesoflistenerModel.POST_SetLoadBalancerPoliciesOfListenerQuery,
    headers:
      ActionSetloadbalancerpoliciesoflistenerModel.POST_SetLoadBalancerPoliciesOfListenerHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Replaces the current set of policies for the specified load balancer port with the specified set of policies.</p> <p>To enable back-end server authentication, use <a>SetLoadBalancerPoliciesForBackendServer</a>.</p> <p>For more information about setting policies, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/ssl-config-update.html">Update the SSL Negotiation Configuration</a>, <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-sticky-sessions.html#enable-sticky-sessions-duration">Duration-Based Session Stickiness</a>, and <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-sticky-sessions.html#enable-sticky-sessions-application">Application-Controlled Session Stickiness</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      operationId: 'POST_SetLoadBalancerPoliciesOfListener',
    },
  })
