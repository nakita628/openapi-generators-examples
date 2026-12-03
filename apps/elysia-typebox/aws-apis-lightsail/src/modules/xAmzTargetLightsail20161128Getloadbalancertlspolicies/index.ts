import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountSetupInProgressExceptionSchema,
  GetLoadBalancerTlsPoliciesRequestSchema,
  GetLoadBalancerTlsPoliciesResultSchema,
  InvalidInputExceptionSchema,
  LoadBalancerTlsPolicySchema,
  LoadBalancerTlsPolicyListSchema,
  ResourceNameSchema,
  ServiceExceptionSchema,
  StringListSchema,
  UnauthenticatedExceptionSchema,
  BooleanSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128GetloadbalancertlspoliciesModel } from './model'

export const xAmzTargetLightsail20161128Getloadbalancertlspolicies = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountSetupInProgressException: AccountSetupInProgressExceptionSchema,
    GetLoadBalancerTlsPoliciesRequest: GetLoadBalancerTlsPoliciesRequestSchema,
    GetLoadBalancerTlsPoliciesResult: GetLoadBalancerTlsPoliciesResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LoadBalancerTlsPolicy: LoadBalancerTlsPolicySchema,
    LoadBalancerTlsPolicyList: LoadBalancerTlsPolicyListSchema,
    ResourceName: ResourceNameSchema,
    ServiceException: ServiceExceptionSchema,
    StringList: StringListSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    Boolean: BooleanSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsPolicies', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetLightsail20161128GetloadbalancertlspoliciesModel.GetLoadBalancerTlsPoliciesHeaders,
    body: 'GetLoadBalancerTlsPoliciesRequest',
    response: {
      200: 'GetLoadBalancerTlsPoliciesResult',
      480: 'ServiceException',
      481: 'AccessDeniedException',
      482: 'AccountSetupInProgressException',
      483: 'UnauthenticatedException',
      484: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of TLS security policies that you can apply to Lightsail load balancers.</p> <p>For more information about load balancer TLS security policies, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configure-load-balancer-tls-security-policy">Configuring TLS security policies on your Amazon Lightsail load balancers</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
      operationId: 'GetLoadBalancerTlsPolicies',
    },
  })
