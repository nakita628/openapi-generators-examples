import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ServiceExceptionSchema,
  InvalidInputExceptionSchema,
  AccessDeniedExceptionSchema,
  AccountSetupInProgressExceptionSchema,
  UnauthenticatedExceptionSchema,
  GetLoadBalancerTlsPoliciesResultSchema,
  GetLoadBalancerTlsPoliciesRequestSchema,
} from '../components'

export const xAmzTargetLightsail20161128GetLoadBalancerTlsPoliciesHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsPolicies',
  describeRoute({
    operationId: 'GetLoadBalancerTlsPolicies',
    description:
      '<p>Returns a list of TLS security policies that you can apply to Lightsail load balancers.</p> <p>For more information about load balancer TLS security policies, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configure-load-balancer-tls-security-policy">Configuring TLS security policies on your Amazon Lightsail load balancers</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetLoadBalancerTlsPoliciesResultSchema) },
        },
      },
      '480': {
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
      },
      '481': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '482': {
        description: 'AccountSetupInProgressException',
        content: {
          'application/json': { schema: resolver(AccountSetupInProgressExceptionSchema) },
        },
      },
      '483': {
        description: 'UnauthenticatedException',
        content: { 'application/json': { schema: resolver(UnauthenticatedExceptionSchema) } },
      },
      '484': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
    },
  }),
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
      'x-amz-target': "'Lightsail_20161128.GetLoadBalancerTlsPolicies'",
    }),
  ),
  validator('json', GetLoadBalancerTlsPoliciesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
