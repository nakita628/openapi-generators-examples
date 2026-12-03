import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccessPointNotFoundExceptionSchema,
  InvalidConfigurationRequestExceptionSchema,
  PolicyNameSchema,
  PolicyNotFoundExceptionSchema,
  ListenerNotFoundExceptionSchema,
  SetLoadBalancerPoliciesOfListenerOutputSchema,
} from '../components'

export const actionSetLoadBalancerPoliciesOfListenerHandler = new Hono()
  .get(
    '/#Action=SetLoadBalancerPoliciesOfListener',
    describeRoute({
      operationId: 'GET_SetLoadBalancerPoliciesOfListener',
      description:
        '<p>Replaces the current set of policies for the specified load balancer port with the specified set of policies.</p> <p>To enable back-end server authentication, use <a>SetLoadBalancerPoliciesForBackendServer</a>.</p> <p>For more information about setting policies, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/ssl-config-update.html">Update the SSL Negotiation Configuration</a>, <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-sticky-sessions.html#enable-sticky-sessions-duration">Duration-Based Session Stickiness</a>, and <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-sticky-sessions.html#enable-sticky-sessions-application">Application-Controlled Session Stickiness</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(SetLoadBalancerPoliciesOfListenerOutputSchema) },
          },
        },
        '480': {
          description: 'AccessPointNotFoundException',
          content: { 'text/xml': { schema: resolver(AccessPointNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'PolicyNotFoundException',
          content: { 'text/xml': { schema: resolver(PolicyNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ListenerNotFoundException',
          content: { 'text/xml': { schema: resolver(ListenerNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InvalidConfigurationRequestException',
          content: { 'text/xml': { schema: resolver(InvalidConfigurationRequestExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        LoadBalancerName: 'string',
        LoadBalancerPort: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        PolicyNames: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(PolicyNameSchema).array(),
        ),
        Action: "'SetLoadBalancerPoliciesOfListener'",
        Version: "'2012-06-01'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=SetLoadBalancerPoliciesOfListener',
    describeRoute({
      operationId: 'POST_SetLoadBalancerPoliciesOfListener',
      description:
        '<p>Replaces the current set of policies for the specified load balancer port with the specified set of policies.</p> <p>To enable back-end server authentication, use <a>SetLoadBalancerPoliciesForBackendServer</a>.</p> <p>For more information about setting policies, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/ssl-config-update.html">Update the SSL Negotiation Configuration</a>, <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-sticky-sessions.html#enable-sticky-sessions-duration">Duration-Based Session Stickiness</a>, and <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-sticky-sessions.html#enable-sticky-sessions-application">Application-Controlled Session Stickiness</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(SetLoadBalancerPoliciesOfListenerOutputSchema) },
          },
        },
        '480': {
          description: 'AccessPointNotFoundException',
          content: { 'text/xml': { schema: resolver(AccessPointNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'PolicyNotFoundException',
          content: { 'text/xml': { schema: resolver(PolicyNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ListenerNotFoundException',
          content: { 'text/xml': { schema: resolver(ListenerNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InvalidConfigurationRequestException',
          content: { 'text/xml': { schema: resolver(InvalidConfigurationRequestExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'SetLoadBalancerPoliciesOfListener'", Version: "'2012-06-01'" }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
